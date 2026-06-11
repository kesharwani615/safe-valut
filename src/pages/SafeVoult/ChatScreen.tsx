import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dayjs from "dayjs";
import { Collapse, Spinner } from "react-bootstrap";
import '../../assets/safeVaultAssets/css/style.css'
import userImg from '../../assets/safeVaultAssets/images/user.png'
import LogoImg from '../../assets/safeVaultAssets/images/Logo.png'
import chat1 from '../../assets/safeVaultAssets/images/chat-icon.png'
import bagIcon from '../../assets/safeVaultAssets/images/bag-icon.png'
import waterMark from '../../assets/safeVaultAssets/images/safe-vault-water-mark-icon.png'
import IconChat from '../../assets/safeVaultAssets/images/icon-chat-vg.png'
import IconZess from '../../assets/safeVaultAssets/images/icon-zeeshn.png'
import dealJourny from '../../assets/safeVaultAssets/images/deal-journey-icon.png'
import fileDoc from '../../assets/safeVaultAssets/images/file-docs-icon.png'
import icon1 from '../../assets/safeVaultAssets/images/Icon-one.png'
import icon2 from '../../assets/safeVaultAssets/images/Icon-two.png'
import icon3 from '../../assets/safeVaultAssets/images/Icon-three.png'
import icon4 from '../../assets/safeVaultAssets/images/Icon-four.png'
import { IoSearchOutline, IoVideocamOutline, IoExitOutline, IoAddOutline } from "react-icons/io5";
import { LuCalendarClock } from "react-icons/lu";
import { MdOutlineGroups } from "react-icons/md";
import { FaPaperclip, FaRegSmile, FaSun, FaCog, FaPaperPlane } from "react-icons/fa";
import { IoIosArrowForward, IoIosArrowUp } from "react-icons/io";
import { useNavigate } from "react-router";
import { SignatureModal } from "./SignatureModal";
import { useChat } from "../../context/ChatContext";
import { NewChatContacts } from "./NewChatContacts";
import { NewChatLauncher } from "./NewChatLauncher";
import { NewGroupChat } from "./NewGroupChat";
import type { VaultConversation, VaultMessage } from "../../@types/vault";

const formatSidebarDate = (date: string | null): string => {
    if (!date) return '';
    return dayjs(date).format('M/D/YY');
};

const formatMessageTime = (date: string): string => {
    return dayjs(date).format('hh:mm A');
};

const ChatScreen: React.FC = () => {
    const navigate = useNavigate();
    const {
        conversations,
        activeConversationId,
        activeConversation,
        messages,
        currentUserId,
        isConnected,
        isLoadingInbox,
        isLoadingMessages,
        isLoadingOlderMessages,
        isSendingMessage,
        hasMoreMessages,
        error,
        openConversation,
        closeConversation,
        sendMessage,
        loadOlderMessages,
        getConversationTitle,
        refreshInbox,
    } = useChat();

    const [open1, setOpen1] = useState(true);
    const [open4, setOpen4] = useState(false);
    const [newChatView, setNewChatView] = useState<
        'none' | 'launcher' | 'direct' | 'group'
    >('none');
    const [draft, setDraft] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const messagesContainerRef = useRef<HTMLDivElement>(null);
    const initialConversationOpened = useRef(false);
    const scrollRestoreHeightRef = useRef<number | null>(null);
    const lastMessageIdRef = useRef<string | null>(null);
    const shouldStickToBottomRef = useRef(true);

    const filteredConversations = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return conversations;

        return conversations.filter((conversation) => {
            const title = getConversationTitle(conversation).toLowerCase();
            const preview = conversation.lastMessagePreview?.toLowerCase() ?? '';
            return title.includes(query) || preview.includes(query);
        });
    }, [conversations, getConversationTitle, searchQuery]);

    const getSenderName = useCallback(
        (message: VaultMessage, conversation: VaultConversation | null) => {
            const participant = conversation?.participants.find(
                (p) => p.userId === message.senderUserId
            );
            return participant?.name ?? message.senderRole;
        },
        []
    );

    const getAvatar = useCallback(
        (userId: string, conversation: VaultConversation | null, isSent: boolean) => {
            const participant = conversation?.participants.find((p) => p.userId === userId);
            if (participant?.profileImageUrl) return participant.profileImageUrl;
            return isSent ? IconZess : IconChat;
        },
        []
    );

    const scrollToBottom = useCallback(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    useEffect(() => {
        shouldStickToBottomRef.current = true;
        lastMessageIdRef.current = null;
        scrollRestoreHeightRef.current = null;
    }, [activeConversationId]);

    useEffect(() => {
        if (
            isConnected &&
            conversations.length > 0 &&
            !activeConversationId &&
            !initialConversationOpened.current
        ) {
            initialConversationOpened.current = true;
            void openConversation(conversations[0].id);
        }
    }, [isConnected, conversations, activeConversationId, openConversation]);

    useEffect(() => {
        if (!isLoadingMessages && messages.length > 0 && shouldStickToBottomRef.current) {
            scrollToBottom();
        }
    }, [isLoadingMessages, activeConversationId, scrollToBottom]);

    useEffect(() => {
        const lastMessage = messages[messages.length - 1];
        const lastMessageId = lastMessage?.id ?? null;

        if (
            lastMessageId &&
            lastMessageIdRef.current &&
            lastMessageId !== lastMessageIdRef.current &&
            shouldStickToBottomRef.current
        ) {
            scrollToBottom();
        }

        lastMessageIdRef.current = lastMessageId;
    }, [messages, scrollToBottom]);

    useEffect(() => {
        if (!isLoadingOlderMessages && scrollRestoreHeightRef.current !== null) {
            const container = messagesContainerRef.current;
            const previousHeight = scrollRestoreHeightRef.current;

            requestAnimationFrame(() => {
                if (!container) return;
                container.scrollTop = container.scrollHeight - previousHeight;
                scrollRestoreHeightRef.current = null;
            });
        }
    }, [isLoadingOlderMessages, messages]);

    useEffect(() => {
        return () => {
            closeConversation();
        };
    }, [closeConversation]);

    const handleSend = async () => {
        if (!draft.trim() || isSendingMessage || !activeConversationId) return;

        const sent = await sendMessage(draft);
        if (sent) setDraft('');
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            void handleSend();
        }
    };

    const handleMessagesScroll = () => {
        const container = messagesContainerRef.current;
        if (!container) return;

        const distanceFromBottom =
            container.scrollHeight - container.scrollTop - container.clientHeight;
        shouldStickToBottomRef.current = distanceFromBottom < 120;

        if (
            !hasMoreMessages ||
            isLoadingOlderMessages ||
            isLoadingMessages ||
            container.scrollTop > 80
        ) {
            return;
        }

        scrollRestoreHeightRef.current = container.scrollHeight;
        shouldStickToBottomRef.current = false;
        void loadOlderMessages();
    };

    const headerTitle = activeConversation
        ? getConversationTitle(activeConversation)
        : 'Select a conversation';

    const headerSubtitle =
        activeConversation?.type === 'group'
            ? `${activeConversation.participants.length} participants`
            : activeConversation?.otherParticipant?.role ?? '';

    const handleConversationStarted = async (conversationId: string) => {
        await refreshInbox();
        await openConversation(conversationId);
    };

    return (
        <div className="safeVoltInner">
            {newChatView === 'launcher' ? (
                <NewChatLauncher
                    onClose={() => setNewChatView('none')}
                    onDirect={() => setNewChatView('direct')}
                    onGroup={() => setNewChatView('group')}
                />
            ) : null}
            {newChatView === 'direct' ? (
                <NewChatContacts
                    onClose={() => setNewChatView('none')}
                    onBack={() => setNewChatView('launcher')}
                    onConversationStarted={(id) => void handleConversationStarted(id)}
                />
            ) : null}
            {newChatView === 'group' ? (
                <NewGroupChat
                    onClose={() => setNewChatView('none')}
                    onBack={() => setNewChatView('launcher')}
                    onConversationStarted={(id) => void handleConversationStarted(id)}
                />
            ) : null}
            <SignatureModal open={open4} toggle={() => setOpen4(false)} />

            <div className="Header">
                <div className="HeaderLeft">
                    <div className="text-white pointer" onClick={() => navigate('/')}>
                        Exit safe vault <IoExitOutline />
                    </div>
                </div>
                <div className="Navigation">
                    <div className="CustomSearch">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search conversations"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <IoSearchOutline className="searchIcon" />
                    </div>
                    <div className="Avater">
                        <figure>
                            <img src={userImg} alt="User" />
                        </figure>
                    </div>
                </div>
            </div>

            <div className="SidenavBar">
                <div className="Logo">
                    <img src={LogoImg} alt="Logo" />
                </div>
                <div className="px-3 pb-2">
                    <button
                        type="button"
                        className="btn w-100 d-flex align-items-center justify-content-center gap-2 text-white fw-semibold"
                        style={{
                            background: 'rgba(0, 128, 128, 1)',
                            borderRadius: '12px',
                            padding: '10px 12px',
                        }}
                        onClick={() => setNewChatView('launcher')}
                    >
                        <IoAddOutline size={20} />
                        New Chat
                    </button>
                </div>
                {error ? (
                    <div className="px-3 py-2 text-white small">{error}</div>
                ) : null}
                {!isConnected ? (
                    <div className="px-3 py-2 text-white small d-flex align-items-center gap-2">
                        <Spinner size="sm" /> Connecting...
                    </div>
                ) : null}
                <ul>
                    {isLoadingInbox && conversations.length === 0 ? (
                        <li className="px-3 py-4 text-white text-center">
                            <Spinner size="sm" className="me-2" />
                            Loading chats...
                        </li>
                    ) : null}

                    {!isLoadingInbox && filteredConversations.length === 0 ? (
                        <li className="px-3 py-4 text-white text-center small">
                            No conversations yet
                        </li>
                    ) : null}

                    {filteredConversations.map((conversation) => (
                        <li
                            key={conversation.id}
                            className={conversation.id === activeConversationId ? "active" : ""}
                        >
                            <a
                                className="pointer"
                                onClick={() => void openConversation(conversation.id)}
                            >
                                <span className="side-nav-icon">
                                    <img
                                        src={
                                            conversation.otherParticipant?.profileImageUrl ||
                                            chat1
                                        }
                                        alt=""
                                    />
                                </span>
                                <span style={{ fontWeight: conversation.unread ? 700 : 400 }}>
                                    {getConversationTitle(conversation)}
                                </span>
                                <span className="side-nav-date">
                                    {formatSidebarDate(conversation.lastMessageAt)}
                                </span>
                                <p>{conversation.lastMessagePreview ?? 'No messages yet'}</p>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="WrapperArea">
                <div className="WrapperBox">
                    <div className="chat-containers">
                        <div className="chat-panel">
                            <div className="chat-header">
                                <div className="Chat-header-left">
                                    <h4>{headerTitle}</h4>
                                    {activeConversation ? (
                                        <span>
                                            <img src={bagIcon} alt="" /> {headerSubtitle}
                                        </span>
                                    ) : null}
                                </div>
                                <div className="Chat-header-right">
                                    <div
                                        className="btn rounded-pill text-white d-flex align-items-center gap-2"
                                        style={{ background: 'rgba(0, 128, 128, 1)' }}
                                    >
                                        <IoVideocamOutline size={22} /> Start Call
                                    </div>
                                    <div
                                        className="btn rounded-circle text-white pointer"
                                        style={{ background: 'rgba(0, 128, 128, 1)' }}
                                        onClick={() => navigate('/calendar?type=safe')}
                                    >
                                        <LuCalendarClock size={20} />
                                    </div>
                                    {activeConversation?.type === 'group' ? (
                                        <div className="iconsWrapper">
                                            <MdOutlineGroups
                                                size={20}
                                                color="rgba(0, 128, 128, 1)"
                                            />
                                        </div>
                                    ) : null}
                                </div>
                            </div>

                            <div
                                className="chat-messages"
                                ref={messagesContainerRef}
                                onScroll={handleMessagesScroll}
                            >
                                <span className="water-mark">
                                    <img src={waterMark} alt="" />
                                </span>

                                {!activeConversation ? (
                                    <div className="text-center text-muted py-5">
                                        Select a conversation to start chatting
                                    </div>
                                ) : null}

                                {activeConversation && isLoadingMessages && messages.length === 0 ? (
                                    <div className="text-center py-4">
                                        <Spinner />
                                    </div>
                                ) : null}

                                {messages.length > 0 ? (
                                    <div className="text-center py-2">
                                        {isLoadingOlderMessages ? (
                                            <Spinner size="sm" />
                                        ) : hasMoreMessages ? (
                                            <small className="text-muted">Scroll up for older messages</small>
                                        ) : (
                                            <small className="text-muted">Beginning of conversation</small>
                                        )}
                                    </div>
                                ) : null}

                                {activeConversation
                                    ? messages.map((message) => {
                                          const isSent = message.senderUserId === currentUserId;
                                          const senderName = getSenderName(message, activeConversation);
                                          const avatar = getAvatar(
                                              message.senderUserId,
                                              activeConversation,
                                              isSent
                                          );

                                          if (isSent) {
                                              return (
                                                  <div key={message.id} className="message sent">
                                                      <span className="message-time">
                                                          {formatMessageTime(message.createdAt)}
                                                      </span>
                                                      <span className="message-text">{senderName}</span>
                                                      <span>
                                                          <img className="images-a" src={avatar} alt="" />
                                                      </span>
                                                      <p>{message.body}</p>
                                                  </div>
                                              );
                                          }

                                          return (
                                              <div key={message.id} className="message received">
                                                  <span>
                                                      <img className="images" src={avatar} alt="" />
                                                  </span>
                                                  <span className="message-text">
                                                      {senderName}{' '}
                                                      <span className="message-time">
                                                          {formatMessageTime(message.createdAt)}
                                                      </span>
                                                  </span>
                                                  <p>{message.body}</p>
                                              </div>
                                          );
                                      })
                                    : null}

                                <div ref={messagesEndRef} />
                            </div>

                            <div className="chat-input">
                                <div className="position-absolute d-flex gap-2 align-items-center">
                                    <span className="ps-2 f-16 pointer">T |</span>
                                    <span className="pointer"><FaPaperclip size={16} /></span>
                                    <span className="pointer"><FaSun size={16} /></span>
                                    <span className="pointer"><FaRegSmile size={16} /></span>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Type here..."
                                    value={draft}
                                    onChange={(e) => setDraft(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    disabled={!activeConversationId || isSendingMessage}
                                    maxLength={2000}
                                />
                                <div className="d-flex gap-2 align-items-center ps-2">
                                    <span className="setting-icon pointer">
                                        <FaCog color="rgba(103, 103, 103, 1)" size={16} />
                                        &nbsp;&nbsp;&nbsp; |
                                    </span>
                                    <button
                                        className="btn"
                                        onClick={() => void handleSend()}
                                        disabled={
                                            !activeConversationId ||
                                            !draft.trim() ||
                                            isSendingMessage
                                        }
                                    >
                                        {isSendingMessage ? (
                                            <Spinner size="sm" />
                                        ) : (
                                            <FaPaperPlane
                                                size={24}
                                                color="rgba(165, 165, 165, 1)"
                                            />
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="SidenavBar-right" style={{ width: activeConversation ? '275px' : '0px' }}>
                <div className="SidenavArea">
                    <div className="SidenavHead">
                        <figure>
                            <img
                                src={
                                    activeConversation?.otherParticipant?.profileImageUrl ||
                                    IconChat
                                }
                                alt=""
                            />
                        </figure>
                        <h4>{headerTitle}</h4>
                    </div>
                    <div className="SidenavBody px-3 pb-3" style={{ overflowY: 'auto' }}>
                        <div className="w-100 p-2 border rounded-3">
                            <div
                                className="d-flex justify-content-between pointer"
                                onClick={() => setOpen1(!open1)}
                            >
                                <div>
                                    <span className="Icon">
                                        <img src={dealJourny} alt="" />
                                    </span>
                                    <span className="text-white ms-2">Deal Journey</span>
                                </div>
                                <div className="text-white">
                                    {open1 ? <IoIosArrowUp size={16} /> : <IoIosArrowForward size={16} />}
                                </div>
                            </div>
                            <Collapse in={open1}>
                                <ol className="px-3 mt-4">
                                    <div className="deal-step completed" style={{ color: '#fff' }}>
                                        Offer Received
                                        <span className="Icon-one"><img src={icon1} alt="" /></span>
                                        <span style={{ color: 'green', fontSize: '12px', fontWeight: '500' }}>
                                            {' '}Completed
                                        </span>
                                        <p className="description">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit
                                        </p>
                                    </div>
                                    <div className="deal-step">
                                        Offer Accepted
                                        <span className="Icon-two"><img src={icon2} alt="" /></span>
                                        <p className="description">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit
                                        </p>
                                    </div>
                                    <div className="deal-step" style={{ color: '#676767' }}>
                                        Lorem Ipsum
                                        <span className="Icon-three"><img src={icon3} alt="" /></span>
                                        <p className="description">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit
                                        </p>
                                    </div>
                                    <div className="deal-step" style={{ color: '#676767' }}>
                                        Lorem Ipsum
                                        <span className="Icon-four"><img src={icon4} alt="" /></span>
                                        <p className="description">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit
                                        </p>
                                    </div>
                                </ol>
                            </Collapse>
                        </div>
                        <div className="w-100 p-2 border rounded-3 mt-3">
                            <div
                                className="d-flex justify-content-between pointer"
                                onClick={() => navigate('/files')}
                            >
                                <div>
                                    <span className="Icon">
                                        <img src={fileDoc} alt="" />
                                    </span>
                                    <span className="text-white ms-2">Files and Documents</span>
                                </div>
                                <div className="text-white">
                                    <IoIosArrowForward size={16} />
                                </div>
                            </div>
                        </div>
                        <div className="w-100 p-2 border rounded-3 mt-3">
                            <div
                                className="d-flex justify-content-between pointer"
                                onClick={() => navigate('/doc-converted')}
                            >
                                <div>
                                    <span className="Icon">
                                        <img src={dealJourny} alt="" />
                                    </span>
                                    <span className="text-white ms-2">Document Converter</span>
                                </div>
                                <div className="text-white">
                                    <IoIosArrowForward size={16} />
                                </div>
                            </div>
                        </div>
                        <div className="w-100 p-2 border rounded-3 mt-3">
                            <div
                                className="d-flex justify-content-between pointer"
                                onClick={() => navigate('/files')}
                            >
                                <div>
                                    <span className="Icon">
                                        <img src={dealJourny} alt="" />
                                    </span>
                                    <span className="text-white ms-2">Digital signing</span>
                                </div>
                                <div className="text-white">
                                    <IoIosArrowForward size={16} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatScreen;
