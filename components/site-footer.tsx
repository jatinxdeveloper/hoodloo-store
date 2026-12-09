import { cacheLife } from 'next/cache';
import Link from 'next/link';
import { brand } from '@/lib/config';
export async function SiteFooter() {
  'use cache';
  cacheLife('hours');
  return <footer className="site-footer"><div className="footer-top"><p>INDEPENDENT BY DESIGN.<br />DIFFERENT BY CHOICE.</p><nav aria-label="Footer navigation">{brand.instagram && <a href={brand.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}{brand.email && <a href={`mailto:${brand.email}`}>Contact</a>}<a href="/privacy">Privacy Policy</a><a href="/terms">Terms and Conditions</a></nav><a href="#top" className="back-top">BACK TO TOP ↑</a></div><Link href="/" className="footer-wordmark" aria-label="Hoodloo home">HOODLOO</Link><div className="footer-bottom"><span>© {new Date().getFullYear()} HOODLOO. ALL RIGHTS RESERVED.</span><span>WEAR YOUR OWN RULES.</span><span>INDEPENDENT. INDIAN. HOODLOO.</span></div></footer>;
}
