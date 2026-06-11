import { io, type Socket } from 'socket.io-client';
import type {
  VaultConversationGetData,
  VaultConversationIdPayload,
  VaultConversationJoinData,
  VaultConversationReadData,
  VaultConversationUpdatedPayload,
  VaultInboxListData,
  VaultMessageNewPayload,
  VaultMessageSendData,
  VaultMessageSendPayload,
  VaultMessagesListData,
  VaultMessagesListPayload,
  VaultSocketAck,
  VaultSocketErrorPayload,
} from '../@types/vault';

const SOCKET_PATH = '/socket.io';

export const VAULT_SOCKET_EVENTS = {
  INBOX_LIST: 'vault:inbox:list',
  CONVERSATION_GET: 'vault:conversation:get',
  CONVERSATION_JOIN: 'vault:conversation:join',
  CONVERSATION_LEAVE: 'vault:conversation:leave',
  MESSAGES_LIST: 'vault:messages:list',
  MESSAGE_SEND: 'vault:message:send',
  CONVERSATION_READ: 'vault:conversation:read',
  MESSAGE_NEW: 'vault:message:new',
  CONVERSATION_UPDATED: 'vault:conversation:updated',
  ERROR: 'error',
} as const;

type VaultServerToClientEvents = {
  [VAULT_SOCKET_EVENTS.MESSAGE_NEW]: (payload: VaultMessageNewPayload) => void;
  [VAULT_SOCKET_EVENTS.CONVERSATION_UPDATED]: (
    payload: VaultConversationUpdatedPayload
  ) => void;
  [VAULT_SOCKET_EVENTS.ERROR]: (payload: VaultSocketErrorPayload) => void;
};

type VaultSocketInstance = Socket<VaultServerToClientEvents>;

let socket: VaultSocketInstance | null = null;

const getSocketUrl = (): string => {
  const socketUrl = import.meta.env.VITE_BFF_SOCKET_URL;
  if (!socketUrl) {
    throw new Error('VITE_BFF_SOCKET_URL is not configured');
  }
  return socketUrl;
};

export const getStoredAuthToken = (): string | null => {
  return sessionStorage.getItem('S_T') || localStorage.getItem('Access_C');
};

const handleAuthFailure = (): void => {
  localStorage.removeItem('Access_C');
  sessionStorage.removeItem('S_T');
  disconnectVaultSocket();
  window.location.reload();
};

const emitWithAck = <T, P extends object = object>(
  event: string,
  payload?: P
): Promise<VaultSocketAck<T>> => {
  return new Promise((resolve) => {
    if (!socket?.connected) {
      resolve({
        success: false,
        code: 'VAULT_CHAT_ERROR',
        message: 'Socket is not connected',
      });
      return;
    }

    const activeSocket = socket as Socket;
    activeSocket.emit(event, payload ?? {}, (ack: VaultSocketAck<T>) => {
      resolve(ack);
    });
  });
};

export const connectVaultSocket = (token?: string): VaultSocketInstance => {
  console.log('connectVaultSocket', token);
  const authToken = token ?? getStoredAuthToken();

  console.log('authToken', authToken);

  if (!authToken) {
    throw new Error('No auth token available for socket connection');
  }

  if (socket?.connected) {
    return socket;
  }

  if (socket) {
    socket.disconnect();
    socket = null;
  }

  socket = io(getSocketUrl(), {
    path: SOCKET_PATH,
    auth: { token: authToken },
    transports: ['websocket', 'polling'],
    autoConnect: true,
  });

  socket.on('connect_error', (error: Error) => {
    const message = error.message.toLowerCase();
    if (
      message.includes('unauthorized') ||
      message.includes('jwt') ||
      message.includes('token') ||
      message.includes('auth')
    ) {
      handleAuthFailure();
    }
  });

  return socket;
};

export const reconnectVaultSocket = (token: string): VaultSocketInstance => {
  disconnectVaultSocket();
  return connectVaultSocket(token);
};

export const disconnectVaultSocket = (): void => {
  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();
    socket = null;
  }
}; 

export const getVaultSocket = (): VaultSocketInstance | null => socket;

export const isVaultSocketConnected = (): boolean =>{
  console.log('socket?.connected', socket?.connected);
  return Boolean(socket?.connected);
}

// Client -> server events (with ack)

export const vaultInboxList = (): Promise<VaultSocketAck<VaultInboxListData>> =>
  emitWithAck<VaultInboxListData>(VAULT_SOCKET_EVENTS.INBOX_LIST, {});

export const vaultConversationGet = (
  payload: VaultConversationIdPayload
): Promise<VaultSocketAck<VaultConversationGetData>> =>
  emitWithAck<VaultConversationGetData>( 
    VAULT_SOCKET_EVENTS.CONVERSATION_GET,
    payload
  );

export const vaultConversationJoin = (
  payload: VaultConversationIdPayload
): Promise<VaultSocketAck<VaultConversationJoinData>> =>
  emitWithAck<VaultConversationJoinData>(
    VAULT_SOCKET_EVENTS.CONVERSATION_JOIN,
    payload
  );

export const vaultConversationLeave = (
  payload: VaultConversationIdPayload
): void => {
  (socket as Socket | null)?.emit(
    VAULT_SOCKET_EVENTS.CONVERSATION_LEAVE,
    payload
  );
};

export const vaultMessagesList = (
  payload: VaultMessagesListPayload
): Promise<VaultSocketAck<VaultMessagesListData>> =>
  emitWithAck<VaultMessagesListData>(VAULT_SOCKET_EVENTS.MESSAGES_LIST, payload);

export const vaultMessageSend = (
  payload: VaultMessageSendPayload
): Promise<VaultSocketAck<VaultMessageSendData>> =>
  emitWithAck<VaultMessageSendData>(VAULT_SOCKET_EVENTS.MESSAGE_SEND, payload);

export const vaultConversationRead = (
  payload: VaultConversationIdPayload
): Promise<VaultSocketAck<VaultConversationReadData>> =>
  emitWithAck<VaultConversationReadData>(
    VAULT_SOCKET_EVENTS.CONVERSATION_READ,
    payload
  );

// Server -> client event subscriptions

export const onVaultMessageNew = (
  handler: (payload: VaultMessageNewPayload) => void
): (() => void) => {
  socket?.on(VAULT_SOCKET_EVENTS.MESSAGE_NEW, handler);
  return () => {
    socket?.off(VAULT_SOCKET_EVENTS.MESSAGE_NEW, handler);
  };
};

export const onVaultConversationUpdated = (
  handler: (payload: VaultConversationUpdatedPayload) => void
): (() => void) => {
  socket?.on(VAULT_SOCKET_EVENTS.CONVERSATION_UPDATED, handler);
  return () => {
    socket?.off(VAULT_SOCKET_EVENTS.CONVERSATION_UPDATED, handler);
  };
};

export const onVaultSocketError = (
  handler: (payload: VaultSocketErrorPayload) => void
): (() => void) => {
  socket?.on(VAULT_SOCKET_EVENTS.ERROR, handler);
  return () => {
    socket?.off(VAULT_SOCKET_EVENTS.ERROR, handler);
  };
};

export const onVaultSocketConnect = (handler: () => void): (() => void) => {
  socket?.on('connect', handler);
  return () => {
    socket?.off('connect', handler);
  };
};

export const onVaultSocketDisconnect = (
  handler: (reason: string) => void
): (() => void) => {
  socket?.on('disconnect', handler);
  return () => {
    socket?.off('disconnect', handler);
  };
};
