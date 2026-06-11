import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import { IoArrowBackOutline, IoCloseOutline, IoSearchOutline } from 'react-icons/io5';
import type { VaultContact } from '../../@types/vault';
import { createGroupConversation, getVaultContacts } from '../../Services/vaultApi';
import {
  GROUP_MIN_OTHER_PARTICIPANTS,
  GROUP_MAX_PARTICIPANTS,
  validateGroupSelection,
  canAddContactToGroup,
} from '../../utils/groupChatValidation';
import chatIcon from '../../assets/safeVaultAssets/images/chat-icon.png';

interface NewGroupChatProps {
  onClose: () => void;
  onBack: () => void;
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

export const NewGroupChat: React.FC<NewGroupChatProps> = ({
  onClose,
  onBack,
  onConversationStarted,
}) => {
  const [contacts, setContacts] = useState<VaultContact[]>([]);
  const [selected, setSelected] = useState<VaultContact[]>([]);
  const [groupTitle, setGroupTitle] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectionError, setSelectionError] = useState<string | null>(null);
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

  const selectionValidation = useMemo(
    () => validateGroupSelection(selected),
    [selected]
  );

  const toggleContact = (contact: VaultContact) => {
    setSelectionError(null);

    const isSelected = selected.some((item) => item.userId === contact.userId);

    if (isSelected) {
      setSelected((prev) =>
        prev.filter((item) => item.userId !== contact.userId)
      );
      return;
    }

    const addError = canAddContactToGroup(selected, contact);
    if (addError) {
      setSelectionError(addError);
      return;
    }

    setSelected((prev) => [...prev, contact]);
  };

  const handleCreateGroup = async () => {
    const title = groupTitle.trim();

    if (!title) {
      setError('Group title is required');
      return;
    }

    const validationError = validateGroupSelection(selected);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsCreating(true);
    setError(null);

    try {
      const result = await createGroupConversation(
        title,
        selected.map((contact) => contact.userId)
      );

      if (!result.success || !result.data?.id) {
        setError(result.message ?? 'Failed to create group');
        return;
      }

      onConversationStarted(result.data.id);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create group');
    } finally {
      setIsCreating(false);
    }
  };

  const canCreate =
    groupTitle.trim().length > 0 &&
    !selectionValidation &&
    !isCreating;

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
          <button
            type="button"
            className="btn btn-link text-white p-0"
            onClick={onBack}
            aria-label="Back"
          >
            <IoArrowBackOutline size={24} />
          </button>
          <h5 className="text-white mb-0 fw-semibold">New group</h5>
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
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Group title (e.g. Deal ABC — core team)"
          value={groupTitle}
          onChange={(e) => setGroupTitle(e.target.value)}
          maxLength={120}
        />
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
        <div className="text-white-50 small mt-2">
          Selected {selected.length} · min {GROUP_MIN_OTHER_PARTICIPANTS}, max{' '}
          {GROUP_MAX_PARTICIPANTS - 1} others
        </div>
      </div>

      {selected.length > 0 ? (
        <div
          className="px-4 py-2 d-flex flex-wrap gap-2"
          style={{ background: 'rgba(0, 55, 55, 1)' }}
        >
          {selected.map((contact) => (
            <button
              key={contact.userId}
              type="button"
              className="btn btn-sm rounded-pill text-white"
              style={{ background: 'rgba(0, 128, 128, 0.8)' }}
              onClick={() => toggleContact(contact)}
            >
              {contact.displayName} ×
            </button>
          ))}
        </div>
      ) : null}

      <div
        className="flex-grow-1 overflow-auto px-2 py-2"
        style={{ background: 'rgba(0, 50, 50, 1)' }}
      >
        {error ? (
          <div className="alert alert-danger mx-3 mt-2">{error}</div>
        ) : null}
        {selectionError ? (
          <div className="alert alert-warning mx-3 mt-2">{selectionError}</div>
        ) : null}
        {selectionValidation && selected.length > 0 ? (
          <div className="alert alert-info mx-3 mt-2">{selectionValidation}</div>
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
              ? 'No eligible contacts found.'
              : 'No contacts match your search.'}
          </div>
        ) : null}

        <ul className="list-unstyled mb-0">
          {filteredContacts.map((contact) => {
            const isSelected = selected.some(
              (item) => item.userId === contact.userId
            );

            return (
              <li key={contact.userId}>
                <button
                  type="button"
                  className="w-100 border-0 text-start d-flex align-items-center gap-3 px-3 py-3 rounded-3 mb-1"
                  style={{
                    background: isSelected
                      ? 'rgba(0, 160, 160, 0.55)'
                      : 'rgba(0, 128, 128, 0.35)',
                    cursor: 'pointer',
                  }}
                  onClick={() => toggleContact(contact)}
                >
                  <input
                    type="checkbox"
                    readOnly
                    tabIndex={-1}
                    checked={isSelected}
                    className="form-check-input m-0 flex-shrink-0 pointer-events-none"
                  />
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
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div
        className="px-4 py-3 border-top"
        style={{ background: 'rgba(0, 80, 80, 1)' }}
      >
        <button
          type="button"
          className="btn w-100 text-white fw-semibold py-2"
          style={{
            background: canCreate ? 'rgba(0, 128, 128, 1)' : 'rgba(100, 100, 100, 0.6)',
          }}
          disabled={!canCreate}
          onClick={() => void handleCreateGroup()}
        >
          {isCreating ? (
            <>
              <Spinner size="sm" className="me-2" />
              Creating group...
            </>
          ) : (
            `Create group (${selected.length} selected)`
          )}
        </button>
      </div>
    </div>
  );
};
