import Link from 'next/link';
import { SiteNav } from './site-nav';
import { SiteFooter } from './site-footer';
export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return <><SiteNav solid /><main className="legal-page" id="top"><Link className="eyebrow" href="/">BACK TO HOODLOO</Link><h1>{title}</h1>{children}</main><SiteFooter /></>;
}
