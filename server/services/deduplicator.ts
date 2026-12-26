import crypto from 'crypto';

export function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .trim();
}

export function generateDuplicateHash(org: string, title: string, deadline: string | null): string {
  const normOrg = normalizeText(org);
  const normTitle = normalizeText(title);
  const normDeadline = deadline ? deadline.split('T')[0] : 'open';
  const rawKey = `${normOrg}:${normTitle}:${normDeadline}`;
  return crypto.createHash('sha256').update(rawKey).digest('hex').slice(0, 16);
}
