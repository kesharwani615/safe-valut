import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { jwtDecode } from 'jwt-decode';
import type { VaultConversation, VaultMessage } from '../@types/vault';
import { useVaultSession } from './VaultSessionContext';
import {
  getStoredAuthToken,
  isVaultSocketConnected,
  onVaultConversationUpdated,
  onVaultMessageNew,
  onVaultSocketConnect,
  onVaultSocketDisconnect,
  vaultConversationJoin,
  vaultConversationLeave,
  vaultConversationRead,
  vaultInboxList,
  vaultMessageSend,
  vaultMessagesList,
} from '../socket/socket';

interface JwtPayload {
  id: string;
}

export type ChatConnectionStatus =
  | 'idle'
  | 'connecting'
  | 'connected'
  | 'disconnected'
  | 'error';

interface ChatContextValue {
  connectionStatus: ChatConnectionStatus;
  isConnected: boolean;
  currentUserId: string | null;
  conversations: VaultConversation[];
  unreadCount: number;
  conversationCount: number;
  activeConversationId: string | null;
  activeConversation: VaultConversation | null;
  messages: VaultMessage[];
  hasMoreMessages: boolean;
  isLoadingInbox: boolean;
  isLoadingMessages: boolean;
  isLoadingOlderMessages: boolean;
  isSendingMessage: boolean;
  error: string | null;
  refreshInbox: () => Promise<void>;
  openConversation: (conversationId: string) => Promise<void>;
  closeConversation: () => void;
  sendMessage: (body: string) => Promise<boolean>;
  loadOlderMessages: () => Promise<void>;
  getConversationTitle: (conversation: VaultConversation) => string;
}

const ChatContext = createContext<ChatContextValue | null>(null);

const MESSAGES_PAGE_SIZE = 50;

const getCurrentUserId = (): string | null => {
  const token = getStoredAuthToken();
  if (!token) return null;

  try {
    return jwtDecode<JwtPayload>(token).id;
  } catch {
    return null;
  }
};

export const getConversationTitle = (
  conversation: VaultConversation
): string => {
  if (conversation.type === 'group' && conversation.title.trim()) {
    return conversation.title;
  }

  if (conversation.otherParticipant?.name) {
    return conversation.otherParticipant.name;
  }

  if (conversation.otherParticipants.length > 0) {
    return conversation.otherParticipants.map((p) => p.name).join(', ');
  }

  return 'Conversation';
};

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated, user } = useVaultSession();
  const [connectionStatus, setConnectionStatus] =
    useState<ChatConnectionStatus>('idle');
  const currentUserId = user?.id ?? getCurrentUserId();
  const [conversations, setConversations] = useState<VaultConversation[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [conversationCount, setConversationCount] = useState(0);
  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(null);
  const [messages, setMessages] = useState<VaultMessage[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [isLoadingInbox, setIsLoadingInbox] = useState(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [isLoadingOlderMessages, setIsLoadingOlderMessages] = useState(false);
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeConversationIdRef = useRef<string | null>(null);
  const messagesCursorRef = useRef<string | null>(null);
  const isLoadingOlderRef = useRef(false);

  useEffect(() => {
    activeConversationIdRef.current = activeConversationId;
  }, [activeConversationId]);

  useEffect(() => {
    messagesCursorRef.current = nextCursor;
  }, [nextCursor]);

  const activeConversation = useMemo(
    () =>
      conversations.find((c) => c.id === activeConversationId) ?? null,
    [conversations, activeConversationId]
  );

  const refreshInbox = useCallback(async () => {
    if (!isVaultSocketConnected()) return;

    setIsLoadingInbox(true);
    setError(null);

    const ack = await vaultInboxList();

    if (ack.success) {
      setConversations(ack.data.conversations);
      setUnreadCount(ack.data.unreadCount);
      setConversationCount(ack.data.conversationCount);
    } else {
      setError(ack.message);
    }

    setIsLoadingInbox(false);
  }, []);

  const loadMessages = useCallback(
    async (conversationId: string, cursor?: string) => {
      const isOlderPage = Boolean(cursor);

      if (isOlderPage) {
        if (isLoadingOlderRef.current) return;
        isLoadingOlderRef.current = true;
        setIsLoadingOlderMessages(true);
      } else {
        setIsLoadingMessages(true);
      }

      setError(null);

      const ack = await vaultMessagesList({
        conversationId,
        limit: MESSAGES_PAGE_SIZE,
        ...(cursor ? { cursor } : {}),
      });

      if (ack.success) {
        const { messages: pageMessages, pagination } = ack.data;

        setMessages((prev) => {
          if (!isOlderPage) return pageMessages;

          const existingIds = new Set(prev.map((message) => message.id));
          const olderMessages = pageMessages.filter(
            (message) => !existingIds.has(message.id)
          );

          return [...olderMessages, ...prev];
        });
        setNextCursor(pagination.nextCursor);
      } else {
        setError(ack.message);
      }

      if (isOlderPage) {
        isLoadingOlderRef.current = false;
        setIsLoadingOlderMessages(false);
      } else {
        setIsLoadingMessages(false);
      }
    },
    []
  );

  const openConversation = useCallback(
    async (conversationId: string) => {
      if (!isVaultSocketConnected()) return;

      const previousId = activeConversationIdRef.current;

      if (previousId && previousId !== conversationId) {
        vaultConversationLeave({ conversationId: previousId });
      }

      setActiveConversationId(conversationId);
      setMessages([]);
      setNextCursor(null);
      setError(null);

      const joinAck = await vaultConversationJoin({ conversationId });

      if (!joinAck.success) {
        setError(joinAck.message);
        setActiveConversationId(null);
        return;
      }

      await loadMessages(conversationId);
      await vaultConversationRead({ conversationId });

      setConversations((prev) => {
        const wasUnread = prev.find((c) => c.id === conversationId)?.unread;

        if (wasUnread) {
          setUnreadCount((count) => Math.max(0, count - 1));
        }

        return prev.map((conversation) =>
          conversation.id === conversationId
            ? { ...conversation, unread: false }
            : conversation
        );
      });
    },
    [loadMessages]
  );

  const closeConversation = useCallback(() => {
    const conversationId = activeConversationIdRef.current;

    if (conversationId) {
      vaultConversationLeave({ conversationId });
    }

    setActiveConversationId(null);
    setMessages([]);
    setNextCursor(null);
  }, []);

  const sendMessage = useCallback(async (body: string): Promise<boolean> => {
    const conversationId = activeConversationIdRef.current;
    const trimmed = body.trim();

    if (!conversationId || !trimmed) return false;

    setIsSendingMessage(true);
    setError(null);

    const ack = await vaultMessageSend({ conversationId, body: trimmed });

    setIsSendingMessage(false);

    if (!ack.success) {
      setError(ack.message);
      return false;
    }

    setMessages((prev) => {
      if (prev.some((m) => m.id === ack.data.message.id)) return prev;
      return [...prev, ack.data.message];
    });

    return true;
  }, []);

  const loadOlderMessages = useCallback(async () => {
    const conversationId = activeConversationIdRef.current;
    const cursor = messagesCursorRef.current;

    if (
      !conversationId ||
      !cursor ||
      isLoadingOlderRef.current ||
      isLoadingMessages
    ) {
      return;
    }

    await loadMessages(conversationId, cursor);
  }, [isLoadingMessages, loadMessages]);

  useEffect(() => {
    if (!isAuthenticated) {
      setConnectionStatus('error');
      setError('Please sign in to use chat.');
      return;
    }

    if (!isVaultSocketConnected()) {
      setConnectionStatus('connecting');
    }

    const unsubConnect = onVaultSocketConnect(() => {
      setConnectionStatus('connected');
      void refreshInbox();
    });

    const unsubDisconnect = onVaultSocketDisconnect(() => {
      setConnectionStatus('disconnected');
    });

    const unsubMessageNew = onVaultMessageNew(
      ({ conversationId, message }) => {
        if (conversationId === activeConversationIdRef.current) {
          setMessages((prev) => {
            if (prev.some((m) => m.id === message.id)) return prev;
            return [...prev, message];
          });
          void vaultConversationRead({ conversationId });
        }
      }
    );

    const unsubConversationUpdated = onVaultConversationUpdated((patch) => {
      setConversations((prev) => {
        const existing = prev.find((c) => c.id === patch.conversationId);

        if (!existing) {
          void refreshInbox();
          return prev;
        }

        const isActive =
          patch.conversationId === activeConversationIdRef.current;
        const shouldMarkUnread = !isActive && !existing.unread;

        if (shouldMarkUnread) {
          setUnreadCount((count) => count + 1);
        }

        return prev
          .map((conversation) =>
            conversation.id === patch.conversationId
              ? {
                  ...conversation,
                  lastMessageAt: patch.lastMessageAt,
                  lastMessagePreview: patch.lastMessagePreview,
                  unread: isActive ? false : true,
                }
              : conversation
          )
          .sort(
            (a, b) =>
              new Date(b.lastMessageAt ?? 0).getTime() -
              new Date(a.lastMessageAt ?? 0).getTime()
          );
      });
    });

    if (isVaultSocketConnected()) {
      setConnectionStatus('connected');
      void refreshInbox();
    }

    return () => {
      unsubConnect();
      unsubDisconnect();
      unsubMessageNew();
      unsubConversationUpdated();
      closeConversation();
      setConnectionStatus('idle');
    };
  }, [closeConversation, isAuthenticated, refreshInbox]);

  const value = useMemo<ChatContextValue>(
    () => ({
      connectionStatus,
      isConnected: connectionStatus === 'connected',
      currentUserId,
      conversations,
      unreadCount,
      conversationCount,
      activeConversationId,
      activeConversation,
      messages,
      hasMoreMessages: Boolean(nextCursor),
      isLoadingInbox,
      isLoadingMessages,
      isLoadingOlderMessages,
      isSendingMessage,
      error,
      refreshInbox,
      openConversation,
      closeConversation,
      sendMessage,
      loadOlderMessages,
      getConversationTitle,
    }),
    [
      connectionStatus,
      currentUserId,
      conversations,
      unreadCount,
      conversationCount,
      activeConversationId,
      activeConversation,
      messages,
      nextCursor,
      isLoadingInbox,
      isLoadingMessages,
      isLoadingOlderMessages,
      isSendingMessage,
      error,
      refreshInbox,
      openConversation,
      closeConversation,
      sendMessage,
      loadOlderMessages,
    ]
  );

  return (
    <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
  );
};

export const useChat = (): ChatContextValue => {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }

  return context;
};
