import type { VaultContact, VaultRole } from '../@types/vault';

export const GROUP_MIN_OTHER_PARTICIPANTS = 2;
export const GROUP_MAX_PARTICIPANTS = 20;
export const GROUP_MAX_INVESTORS = 1;

const SHARED_DEAL_ROLES: VaultRole[] = ['company', 'broker', 'investor'];

const contactsRequiringSharedDeal = (contacts: VaultContact[]) =>
  contacts.filter((contact) => SHARED_DEAL_ROLES.includes(contact.role));

const validateSharedDeals = (contacts: VaultContact[]): string | null => {
  const requiring = contactsRequiringSharedDeal(contacts);
  if (requiring.length < 2) return null;
  if (getSharedDealIds(requiring).length === 0) {
    return 'All members must share at least one deal';
  }
  return null;
};

export const getSharedDealIds = (contacts: VaultContact[]): string[] => {
  if (contacts.length === 0) return [];

  return contacts.slice(1).reduce<string[]>(
    (shared, contact) =>
      shared.filter((dealId) => contact.dealIds.includes(dealId)),
    [...contacts[0].dealIds]
  );
};

export const validateGroupSelection = (
  selected: VaultContact[]
): string | null => {
  if (selected.length < GROUP_MIN_OTHER_PARTICIPANTS) {
    return `Select at least ${GROUP_MIN_OTHER_PARTICIPANTS} other participants`;
  }

  if (selected.length > GROUP_MAX_PARTICIPANTS - 1) {
    return `Maximum ${GROUP_MAX_PARTICIPANTS - 1} other participants (${GROUP_MAX_PARTICIPANTS} total)`;
  }

  const investorCount = selected.filter(
    (contact) => contact.role === 'investor'
  ).length;

  if (investorCount > GROUP_MAX_INVESTORS) {
    return 'Only one investor is allowed per group';
  }

  return validateSharedDeals(selected);
};

export const canAddContactToGroup = (
  selected: VaultContact[],
  candidate: VaultContact
): string | null => {
  if (selected.some((contact) => contact.userId === candidate.userId)) {
    return null;
  }

  const nextSelection = [...selected, candidate];

  if (nextSelection.length > GROUP_MAX_PARTICIPANTS - 1) {
    return `Maximum ${GROUP_MAX_PARTICIPANTS - 1} other participants (${GROUP_MAX_PARTICIPANTS} total)`;
  }

  const investorCount = nextSelection.filter(
    (contact) => contact.role === 'investor'
  ).length;

  if (investorCount > GROUP_MAX_INVESTORS) {
    return 'Only one investor is allowed per group';
  }

  if (nextSelection.length >= 2) {
    return validateSharedDeals(nextSelection);
  }

  return null;
};
