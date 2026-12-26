// Bounds synchronized with firebase-blueprint.json and firestore.rules
export const FIELD_LIMITS = {
  institutionName: { min: 2, max: 140 },
  studentName: { min: 2, max: 120 },
  parentName: { min: 2, max: 120 },
  name: { min: 2, max: 120 },
  email: { min: 5, max: 160 },
  phone: { min: 6, max: 30 },
  gradeOrProgram: { min: 1, max: 120 },
  previousSchool: { max: 160 },
  enquiryMessage: { max: 1500 },
  subject: { min: 2, max: 160 },
  contactMessage: { min: 5, max: 2000 },
  newsTitle: { min: 3, max: 160 },
  newsDate: { min: 8, max: 30 },
  newsCategory: { min: 2, max: 60 },
  newsSummary: { min: 5, max: 400 },
  newsBody: { min: 5, max: 6000 },
  galleryTitle: { min: 2, max: 140 },
  galleryCaption: { max: 300 },
  altText: { min: 3, max: 220 },
  url: { min: 8, max: 400 },
  facultyName: { min: 2, max: 120 },
  facultyRole: { min: 2, max: 120 },
  facultySubject: { min: 2, max: 120 },
  facultyQualification: { min: 2, max: 180 },
} as const;

export const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
export const WHATSAPP_NUMBER_REGEX = /^[0-9]{0,20}$/;
export const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{0,20}$/;

export function isSafeHttpUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function safeExternalUrl(url: string | undefined | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  return isSafeHttpUrl(trimmed) ? trimmed : null;
}

export function safeAssetOrHttpUrl(url: string | undefined | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/')) return trimmed;
  return isSafeHttpUrl(trimmed) ? trimmed : null;
}

export function extractYouTubeId(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : '';
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const v = parsed.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = parsed.pathname.split('/').filter(Boolean);
      const embedIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts' || p === 'live');
      if (embedIdx >= 0 && parts[embedIdx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[embedIdx + 1])) {
        return parts[embedIdx + 1];
      }
    }
  } catch {
    return '';
  }
  return '';
}

export function buildWhatsAppUrl(number: string, message: string): string | null {
  const digits = number.replace(/\D/g, '');
  if (!digits || digits.length < 7 || digits.length > 15) return null;
  const encoded = encodeURIComponent(
    message.trim() || 'Hello Wholeworldtechnologies School and College, I would like information about admissions.'
  );
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildMailtoUrl(to: string, subject: string, body: string): string | null {
  if (!EMAIL_REGEX.test(to.trim())) return null;
  return `mailto:${encodeURIComponent(to.trim())}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function formatTimestamp(ts?: { seconds: number } | null): string {
  if (!ts || typeof ts.seconds !== 'number') return '—';
  try {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(ts.seconds * 1000));
  } catch {
    return '—';
  }
}

export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return '';
  const parsed = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(parsed);
}

export function isPlaceholderValue(val: string | undefined | null): boolean {
  if (!val) return true;
  const trimmed = val.trim();
  return !trimmed || trimmed.startsWith('[') || trimmed.includes('[Placeholder');
}

export function sanitizeCsvCell(value: unknown): string {
  const str = String(value ?? '').replace(/"/g, '""');
  const needsPrefix = /^[=+\-@\t\r]/.test(str);
  return `"${needsPrefix ? `'${str}` : str}"`;
}
