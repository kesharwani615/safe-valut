import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import { IoArrowBackOutline, IoCloseOutline, IoSearchOutline } from 'react-icons/io5';
import type { VaultContact } from '../../@types/vault';
import { createDirectConversation, getVaultContacts } from '../../Services/vaultApi';
import chatIcon from '../../assets/safeVaultAssets/images/chat-icon.png';

interface NewChatContactsProps {
  onClose: () => void;
  onBack?: () => void;
  onConversationStarted: (conversationId: string) => void;
}

const formatRelationship = (types: VaultContact['relationshipTypes']): string => {
  const labels: Record<string, string> = {
    accepted_offer: 'Accepted offer',
    hired_psp: 'Hired PSP',
    deal_party: 'Deal party',
  };

  return types.map((t) => labels[t] ?? t).join(' · ');
};

export const NewChatContacts: React.FC<NewChatContactsProps> = ({
  onClose,
  onBack,
  onConversationStarted,
}) => {
  const [contacts, setContacts] = useState<VaultContact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isStarting, setIsStarting] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const loadContacts = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await getVaultContacts();

      if (!result.success || !result.data) {
        setError(result.message ?? 'Failed to load contacts');
        setContacts([]);
        return;
      }

      setContacts(result.data.contacts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load contacts');
      setContacts([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadContacts();
  }, [loadContacts]);

  const filteredContacts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return contacts;

    return contacts.filter(
      (contact) =>
        contact.displayName.toLowerCase().includes(query) ||
        contact.role.toLowerCase().includes(query)
    );
  }, [contacts, searchQuery]);

  const handleContactClick = async (contact: VaultContact) => {
    if (isStarting) return;

    setIsStarting(contact.userId);
    setError(null);

    try {
      const result = await createDirectConversation(contact.userId);

      if (!result.success || !result.data?.id) {
        setError(result.message ?? 'Failed to start conversation');
        return;
      }

      onConversationStarted(result.data.id);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start conversation');
    } finally {
      setIsStarting(null);
    }
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column"
      style={{ zIndex: 1050, background: 'rgba(0, 0, 0, 0.85)' }}
    >
      <div
        className="d-flex align-items-center justify-content-between px-4 py-3 border-bottom"
        style={{ background: 'rgba(0, 80, 80, 1)' }}
      >
        <div className="d-flex align-items-center gap-2">
          {onBack ? (
            <button
              type="button"
              className="btn btn-link text-white p-0"
              onClick={onBack}
              aria-label="Back"
            >
              <IoArrowBackOutline size={24} />
            </button>
          ) : null}
          <h5 className="text-white mb-0 fw-semibold">Direct chat</h5>
        </div>
        <button
          type="button"
          className="btn btn-link text-white p-0"
          onClick={onClose}
          aria-label="Close"
        >
          <IoCloseOutline size={28} />
        </button>
      </div>

      <div className="px-4 py-3" style={{ background: 'rgba(0, 60, 60, 1)' }}>
        <div className="CustomSearch position-relative">
          <input
            type="text"
            className="form-control"
            placeholder="Search contacts"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <IoSearchOutline className="searchIcon" />
        </div>
      </div>

      <div
        className="flex-grow-1 overflow-auto px-2 py-2"
        style={{ background: 'rgba(0, 50, 50, 1)' }}
      >
        {error ? (
          <div className="alert alert-danger mx-3 mt-2">{error}</div>
        ) : null}

        {isLoading ? (
          <div className="text-center text-white py-5">
            <Spinner className="me-2" />
            Loading contacts...
          </div>
        ) : null}

        {!isLoading && filteredContacts.length === 0 ? (
          <div className="text-center text-white-50 py-5 px-3">
            {contacts.length === 0
              ? 'No eligible contacts found. You need an accepted offer or active hire relationship.'
              : 'No contacts match your search.'}
          </div>
        ) : null}

        <ul className="list-unstyled mb-0">
          {filteredContacts.map((contact) => (
            <li key={contact.userId}>
              <button
                type="button"
                className="w-100 border-0 text-start d-flex align-items-center gap-3 px-3 py-3 rounded-3 mb-1"
                style={{
                  background: 'rgba(0, 128, 128, 0.35)',
                  cursor: isStarting ? 'wait' : 'pointer',
                  opacity: isStarting && isStarting !== contact.userId ? 0.6 : 1,
                }}
                onClick={() => void handleContactClick(contact)}
                disabled={Boolean(isStarting)}
              >
                <span
                  className="rounded-circle overflow-hidden flex-shrink-0"
                  style={{ width: 48, height: 48 }}
                >
                  <img
                    src={contact.profileImageUrl || chatIcon}
                    alt=""
                    className="w-100 h-100 object-fit-cover"
                  />
                </span>
                <div className="flex-grow-1 min-w-0">
                  <div className="text-white fw-semibold text-truncate">
                    {contact.displayName}
                  </div>
                  <div className="text-white-50 small text-capitalize">
                    {contact.role}
                  </div>
                  <div className="text-white-50 small text-truncate">
                    {formatRelationship(contact.relationshipTypes)}
                  </div>
                </div>
                {isStarting === contact.userId ? (
                  <Spinner size="sm" className="text-white flex-shrink-0" />
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
