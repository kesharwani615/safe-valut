import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Modal, Spinner } from 'react-bootstrap';
import { jwtDecode } from 'jwt-decode';
import type { VaultBootstrapData, VaultRole, VaultUser } from '../@types/vault';
import {
  bootstrapVaultSession,
  clearVaultToken,
  exchangeVaultHandoffCode,
  getVaultToken,
  storeVaultToken,
  stripHandoffCodeFromUrl,
} from '../Services/vaultApi';
import {
  connectVaultSocket,
  disconnectVaultSocket,
  isVaultSocketConnected,
  onVaultSocketConnect,
  vaultInboxList,
} from '../socket/socket';

interface JwtPayload {
  id: string;
  email: string;
  roles: VaultRole[];
  entityType?: string;
}

const waitForSocketConnection = (): Promise<void> => {
  if (isVaultSocketConnected()) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const timeoutId = window.setTimeout(() => {
      console.log('Socket connection timed out');
      reject(new Error('Socket connection timed out'));
    }, 15000);

    const unsubscribe = onVaultSocketConnect(() => {
      window.clearTimeout(timeoutId);
      unsubscribe();
      resolve();
    });
  });
};

const getUserFromToken = (token: string): VaultUser | null => {
  try {
    const payload = jwtDecode<JwtPayload>(token);
    return {
      id: payload.id,
      email: payload.email,
      roles: payload.roles,
      entityType: payload.entityType ?? '',
    };
  } catch {
    return null;
  }
};

export type VaultSessionStatus =
  | 'loading'
  | 'authenticated'
  | 'unauthenticated'
  | 'error';

interface VaultSessionContextValue {
  status: VaultSessionStatus;
  isAuthenticated: boolean;
  isLoading: boolean;
  user: VaultUser | null;
  bootstrap: VaultBootstrapData | null;
  error: string | null;
  retrySession: () => void;
}

const VaultSessionContext = createContext<VaultSessionContextValue | null>(
  null
);

export const VaultSessionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [status, setStatus] = useState<VaultSessionStatus>('loading');
  const [user, setUser] = useState<VaultUser | null>(null);
  const [bootstrap, setBootstrap] = useState<VaultBootstrapData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [initKey, setInitKey] = useState(0);

  const resolveSession = useCallback(async () => {
    setStatus('loading');
    setError(null);

    try {
      const params = new URLSearchParams(window.location.search);
      const handoffCode = params.get('code');
      let token = getVaultToken();
      let resolvedUser: VaultUser | null = null;

      if (handoffCode) {
        const exchangeResult = await exchangeVaultHandoffCode(handoffCode);

        if (!exchangeResult.success || !exchangeResult.data?.token) {
          setUser(null);
          setBootstrap(null);
          setStatus('error');
          setError(
            exchangeResult.message ?? 'Invalid or expired handoff code'
          );
          stripHandoffCodeFromUrl();
          return;
        }

        console.log("exchangeResult:", exchangeResult);

        token = exchangeResult.data.token;
        resolvedUser = exchangeResult.data.user;
        storeVaultToken(token);
        stripHandoffCodeFromUrl();
      }

      if (!token) {
        setUser(null);
        setBootstrap(null);
        setStatus('unauthenticated');
        return;
      }

      if (!resolvedUser) {
        resolvedUser = getUserFromToken(token);
      }

      setUser(resolvedUser);

      const bootstrapResult = await bootstrapVaultSession();
      console.log("bootstrapResult:", bootstrapResult);

      if (!bootstrapResult.success || !bootstrapResult.data) {
        if (bootstrapResult.message?.includes('subscription')) {
          setBootstrap(null);
          setStatus('authenticated');
          setError(bootstrapResult.message);
          connectVaultSocket(token);
          return;
        }

        setUser(null);
        setBootstrap(null);
        setStatus('error');
        setError(bootstrapResult.message ?? 'Failed to start SafeVault session');
        return;
      }

      setBootstrap(bootstrapResult.data);
      // console.log('connectVaultSocket', token);
      connectVaultSocket(token);
      await waitForSocketConnection();

      const inboxAck = await vaultInboxList();
      if (!inboxAck.success && inboxAck.message) {
        console.warn('Inbox preload failed:', inboxAck.message);
      }

      setStatus('authenticated');
    } catch (err) {
      console.log("err:", err);
      setUser(null);
      setBootstrap(null);
      setStatus('error');
      setError(
        err instanceof Error ? err.message : 'Failed to initialize SafeVault'
      );
    }
  }, []);

  useEffect(() => {
    void resolveSession();

    return () => {
      disconnectVaultSocket();
    };
  }, [resolveSession, initKey]);

  const retrySession = useCallback(() => {
    clearVaultToken();
    setInitKey((key) => key + 1);
  }, []);

  const value = useMemo<VaultSessionContextValue>(
    () => ({
      status,
      isAuthenticated: status === 'authenticated',
      isLoading: status === 'loading',
      user,
      bootstrap,
      error,
      retrySession,
    }),
    [status, user, bootstrap, error, retrySession]
  );

  if (status === 'loading') {
    return (
      <VaultSessionContext.Provider value={value}>
        <Modal show centered contentClassName="loaderStyle">
          <Spinner className="m-auto text-white" />
        </Modal>
      </VaultSessionContext.Provider>
    );
  }

  return (
    <VaultSessionContext.Provider value={value}>
      {children}
    </VaultSessionContext.Provider>
  );
};

export const useVaultSession = (): VaultSessionContextValue => {
  const context = useContext(VaultSessionContext);

  if (!context) {
    throw new Error('useVaultSession must be used within a VaultSessionProvider');
  }

  return context;
};
