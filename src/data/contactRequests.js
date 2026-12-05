export const CONTACT_REQUESTS_KEY = 'ersona-swim-contact-requests';

export const CONTACT_REQUEST_STATUSES = [
  { id: 'new', labelId: 'Baru', labelEn: 'New' },
  { id: 'contacted', labelId: 'Sudah Dihubungi', labelEn: 'Contacted' },
  { id: 'closed', labelId: 'Selesai', labelEn: 'Closed' },
];

export function normalizeWhatsAppNumber(value) {
  const compact = value.trim().replace(/[\s().-]/g, '');
  const localNumber = compact.replace(/^(?:\+?62|0)/, '');
  return /^8\d{8,11}$/.test(localNumber) ? `62${localNumber}` : null;
}

export function readContactRequests() {
  const saved = window.localStorage.getItem(CONTACT_REQUESTS_KEY);
  const requests = saved ? JSON.parse(saved) : [];
  return Array.isArray(requests) ? requests : [];
}
