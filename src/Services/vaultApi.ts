import axiosInstance from '../axios/axiosInstance';
import type {
  VaultApiResponse,
  VaultBootstrapData,
  VaultContactsData,
  VaultConversation,
  VaultCreateDirectConversationPayload,
  VaultCreateGroupConversationPayload,
  VaultHandoffExchangeData,
} from '../@types/vault';

const TOKEN_KEY = 'Access_C';

export const getVaultToken = (): string | null => {
  return sessionStorage.getItem('S_T') || localStorage.getItem(TOKEN_KEY);
};

export const storeVaultToken = (token: string): void => {
  console.log("token:", token);
  localStorage.setItem("Access_C", token);
  sessionStorage.removeItem('S_T');
};

export const clearVaultToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem('S_T');
};

export const stripHandoffCodeFromUrl = (): void => {
  const url = new URL(window.location.href);
  if (!url.searchParams.has('code')) return;

  url.searchParams.delete('code');
  const cleanUrl = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState({}, document.title, cleanUrl);
};

export const exchangeVaultHandoffCode = async (
  code: string
): Promise<VaultApiResponse<VaultHandoffExchangeData>> => {
  const response = await fetch(
    `${import.meta.env.VITE_BASEURL}auth/vault-handoff/exchange`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    }
  );

  return response.json();
};

export const bootstrapVaultSession = async (
  token?: string
): Promise<VaultApiResponse<VaultBootstrapData>> => {
  const authToken = token ?? getVaultToken();

  const response = await axiosInstance.post<VaultApiResponse<VaultBootstrapData>>(
    'vault/session/bootstrap',
    {},
    {
      headers: authToken
        ? { Authorization: `Bearer ${authToken}` }
        : undefined,
    }
  );

  return response.data;
};

export const getVaultContacts = async (
  dealId?: string
): Promise<VaultApiResponse<VaultContactsData>> => {
  const authToken = getVaultToken();
  const url = dealId
    ? `vault/contacts?dealId=${encodeURIComponent(dealId)}`
    : 'vault/contacts';

  const response = await axiosInstance.get<VaultApiResponse<VaultContactsData>>(
    url,
    {
      headers: authToken
        ? { Authorization: `Bearer ${authToken}` }
        : undefined,
    }
  );

  return response.data;
};

export const createDirectConversation = async (
  participantUserId: string
): Promise<VaultApiResponse<VaultConversation>> => {
  const authToken = getVaultToken();
  const payload: VaultCreateDirectConversationPayload = {
    type: 'direct',
    participantUserId,
  };

  const response = await axiosInstance.post<VaultApiResponse<VaultConversation>>(
    'vault/conversations',
    payload,
    {
      headers: authToken
        ? { Authorization: `Bearer ${authToken}` }
        : undefined,
    }
  );

  return response.data;
};

export const createGroupConversation = async (
  title: string,
  participantUserIds: string[]
): Promise<VaultApiResponse<VaultConversation>> => {
  const authToken = getVaultToken();
  const payload: VaultCreateGroupConversationPayload = {
    type: 'group',
    title: title.trim(),
    participantUserIds,
  };

  const response = await axiosInstance.post<VaultApiResponse<VaultConversation>>(
    'vault/conversations',
    payload,
    {
      headers: authToken
        ? { Authorization: `Bearer ${authToken}` }
        : undefined,
    }
  );

  return response.data;
};