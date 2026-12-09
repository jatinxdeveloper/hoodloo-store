import { Instagram } from './instagram';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { brand } from '@/lib/config';
export function SiteNav({ solid = false }: { solid?: boolean }) {
  return <header className={`site-nav ${solid ? 'nav-solid' : ''}`}><Link className="wordmark" href="/" aria-label="Hoodloo home">HOODLOO</Link><span className="nav-positioning">INDEPENDENT MENSWEAR</span><nav aria-label="Main navigation">{brand.instagram && <a className="instagram-link" href={brand.instagram} target="_blank" rel="noopener noreferrer" aria-label="Hoodloo on Instagram"><Instagram size={19} strokeWidth={1.4} /></a>}<a className="nav-access" href={solid ? '/#early-access' : '#early-access'}>GET EARLY ACCESS <ArrowUpRight size={16} strokeWidth={1.4} /></a></nav></header>;
}
