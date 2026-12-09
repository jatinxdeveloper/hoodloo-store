import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { brand } from '@/lib/config';
import './globals.css';
const display = localFont({ src: './fonts/BarlowCondensed-SemiBold.woff2', variable: '--font-display', weight: '600', display: 'swap' });
const body = localFont({ src: './fonts/Inter-Variable.woff2', variable: '--font-body', weight: '100 900', display: 'swap' });
const title = 'HOODLOO — Independent Menswear | Coming Soon';
const description = "A new era of men's fashion is coming. Discover premium streetwear, elevated essentials and independent style. Join Hoodloo for exclusive early access.";
export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl || 'http://localhost:3000'),
  title: { default: title, template: '%s | HOODLOO' }, description,
  ...(brand.siteUrl ? { alternates: { canonical: '/' } } : { robots: { index: false, follow: false } }),
  openGraph: { title, description, type: 'website', siteName: 'HOODLOO', locale: 'en_IN', images: [{ url: '/images/social-preview.jpg', width: 1200, height: 630, alt: 'HOODLOO — Not made to fit in. Independent menswear.' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/social-preview.jpg'] },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
};
export const viewport: Viewport = { themeColor: '#111111' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body><a className="skip-link" href="#top">Skip to content</a>{children}</body></html>;
}
