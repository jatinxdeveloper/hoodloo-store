function publicUrl(value: string | undefined) {
  if (!value) return null;
  try { const url = new URL(value); return url.protocol === 'https:' || (url.protocol === 'http:' && url.hostname === 'localhost') ? url.origin : null; } catch { return null; }
}
function instagramUrl(value: string | undefined) {
  if (!value) return null;
  try { const url = new URL(value); return url.protocol === 'https:' && ['instagram.com', 'www.instagram.com'].includes(url.hostname) && url.pathname !== '/' ? url.href : null; } catch { return null; }
}
const configuredDate = process.env.NEXT_PUBLIC_LAUNCH_DATE;
export const LAUNCH_DATE = configuredDate && /T.*(?:Z|[+-]\d{2}:\d{2})$/.test(configuredDate) && Number.isFinite(Date.parse(configuredDate)) ? configuredDate : null;
export const brand = {
  name: 'HOODLOO',
  siteUrl: publicUrl(process.env.NEXT_PUBLIC_SITE_URL),
  instagram: instagramUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env.NEXT_PUBLIC_CONTACT_EMAIL || '') ? process.env.NEXT_PUBLIC_CONTACT_EMAIL : null,
};
