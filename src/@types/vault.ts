export type VaultRole = 'investor' | 'company' | 'broker' | 'psp';
export type VaultConversationType = 'direct' | 'group';

export type VaultSocketErrorCode =
  | 'INBOX_FAILED'
  | 'GET_FAILED'
  | 'JOIN_FAILED'
  | 'MESSAGES_FAILED'
  | 'SEND_FAILED'
  | 'READ_FAILED'
  | 'VAULT_CHAT_ERROR'
  | 'VAULT_JOIN_FAILED'
  | 'VAULT_SEND_FAILED';

export interface VaultSocketAckSuccess<T> {
  success: true;
  data: T;
}

export interface VaultSocketAckFailure {
  success: false;
  code: VaultSocketErrorCode;
  message: string;
}

export type VaultSocketAck<T> = VaultSocketAckSuccess<T> | VaultSocketAckFailure;

export interface VaultParticipant {
  userId: string;
  role: VaultRole;
  name: string;
  profileImageUrl: string | null;
}

export interface VaultConversation {
  id: string;
  type: VaultConversationType;
  title: string;
  participants: VaultParticipant[];
  otherParticipants: VaultParticipant[];
  otherParticipant: VaultParticipant | null;
  dealIds: string[];
  offerIds: string[];
  lastMessageAt: string | null;
  lastMessagePreview: string | null;
  unread: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface VaultMessage {
  id: string;
  conversationId: string;
  senderUserId: string;
  senderRole: VaultRole;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export interface VaultMessagesPagination {
  limit: number;
  nextCursor: string | null;
}

export interface VaultInboxListData {
  conversations: VaultConversation[];
  unreadCount: number;
  conversationCount: number;
}

export interface VaultConversationGetData {
  conversation: VaultConversation;
}

export interface VaultConversationJoinData {
  conversationId: string;
  room: string;
}

export interface VaultMessagesListData {
  messages: VaultMessage[];
  pagination: VaultMessagesPagination;
}

export interface VaultMessageSendData {
  message: VaultMessage;
}

export interface VaultConversationReadData {
  read: true;
}

export interface VaultMessageNewPayload {
  conversationId: string;
  message: VaultMessage;
}

export interface VaultConversationUpdatedPayload {
  conversationId: string;
  lastMessageAt: string;
  lastMessagePreview: string;
}

export interface VaultSocketErrorPayload {
  code: VaultSocketErrorCode;
  message: string;
}

export interface VaultMessagesListPayload {
  conversationId: string;
  limit?: number;
  cursor?: string;
  since?: string;
}

export interface VaultMessageSendPayload {
  conversationId: string;
  body: string;
}

export interface VaultConversationIdPayload {
  conversationId: string;
}

export interface VaultApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface VaultUser {
  id: string;
  email: string;
  roles: VaultRole[];
  entityType: string;
}

export interface VaultHandoffExchangeData {
  token: string;
  user: VaultUser;
}

export type VaultRelationshipType =
  | 'accepted_offer'
  | 'hired_psp'
  | 'deal_party';

export interface VaultContact {
  userId: string;
  role: VaultRole;
  displayName: string;
  profileImageUrl: string | null;
  dealIds: string[];
  offerIds: string[];
  relationshipTypes: VaultRelationshipType[];
}

export interface VaultContactsData {
  contacts: VaultContact[];
}

export interface VaultCreateDirectConversationPayload {
  type: 'direct';
  participantUserId: string;
}

export interface VaultCreateGroupConversationPayload {
  type: 'group';
  title: string;
  participantUserIds: string[];
}

export interface VaultBootstrapData {
  subscription: {
    active: boolean;
    subscribedAt: string | null;
  };
  context: {
    offerId: string | null;
    dealId: string | null;
    highlightContactUserId: string | null;
    conversationId: string | null;
  };
  inboxPreview: {
    unreadCount: number;
    conversationCount: number;
  };
}
