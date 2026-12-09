import { Instagram } from '@/components/instagram';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Asterisk } from 'lucide-react';
import { SiteNav } from '@/components/site-nav';
import { SiteFooter } from '@/components/site-footer';
import { Experience } from '@/components/experience';
import { WaitlistForm } from '@/components/waitlist-form';
import { Countdown } from '@/components/countdown';
import { brand } from '@/lib/config';

const collection = [
  { name: 'OVERSIZED TEES', image: 'hero', alt: 'South Asian model in an oversized black heavyweight T-shirt', className: 'tee-image', detail: 'ROOM TO BE YOURSELF.' },
  { name: 'PREMIUM HOODIES', image: 'hoodie', alt: 'South Asian model in a premium ivory hoodie', detail: 'COMFORT. WITHOUT COMPROMISE.' },
  { name: 'SWEATSHIRTS', image: 'sweatshirt', alt: 'South Asian model wearing a charcoal crewneck sweatshirt', detail: 'EFFORTLESS BY DESIGN.' },
  { name: 'EVERYDAY ESSENTIALS', image: 'essentials', alt: 'South Asian model in an ivory tee and stone trousers in a concrete corridor', detail: 'ANY DAY. YOUR WAY.' },
];
export default function Home() {
  return <>
    <Experience /><SiteNav />
    <main id="top">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-photo"><Image src="/images/hero.webp" alt="Hoodloo campaign: a model in an oversized black tee against brutalist concrete architecture" fill sizes="100vw" preload className="object-cover" /></div>
        <div className="hero-shade" />
        <div className="hero-content"><p className="eyebrow hero-eyebrow">INDEPENDENT MENSWEAR <span>—</span> DROP 01</p><h1 className="hero-title" id="hero-heading"><span className="line"><span>NOT MADE</span></span><span className="line"><span>TO FIT IN.</span></span></h1><p className="hero-copy">A new era of everyday essentials.<br />Designed for individuality. Built to stand apart.</p><a className="button button-light hero-cta" href="#early-access" data-magnetic><span>GET EARLY ACCESS</span><ArrowUpRight size={21} strokeWidth={1.5} /></a></div>
        <span className="hero-side-note">MADE FOR THE DIFFERENT.</span>
        <div className="hero-bottom"><a href="#manifesto" className="scroll-link"><span className="scroll-line" /><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a><span className="hero-tagline">Wear Your Own Rules.</span><span className="drop-note"><span className="tiny-square" />THE FIRST DROP IS COMING.</span></div>
      </section>
      <div className="marquee" role="img" aria-label="Wear your own rules. Independent menswear. Drop 01. No rules. Just Hoodloo."><div className="marquee-track" aria-hidden="true">{[0,1,2,3].map(i => <span className="marquee-copy" key={i}>WEAR YOUR OWN RULES <Asterisk /> INDEPENDENT MENSWEAR <Asterisk /> DROP 01 <Asterisk /> NO RULES. JUST HOODLOO. <Asterisk /></span>)}</div></div>
      <section className="manifesto section-padding" id="manifesto" aria-labelledby="manifesto-heading">
        <div className="section-kicker"><span>THE HOODLOO MINDSET</span><span>EST. INDEPENDENT</span></div>
        <div className="manifesto-grid"><div className="manifesto-text"><h2 id="manifesto-heading" data-reveal>WE DON’T<br />FOLLOW TRENDS.<br />WE SET OUR OWN.</h2><div className="manifesto-copy" data-reveal><p>HOODLOO is built for men who refuse to blend in. We believe style isn’t about following rules — it’s about creating your own.</p><p>Thoughtfully designed silhouettes, elevated essentials and everyday confidence.</p><p>No unnecessary noise.<br /><strong>Just clothing that speaks for itself.</strong></p></div><span className="manifesto-signoff">NOT FOR EVERYONE. MAYBE FOR YOU.</span></div><div className="manifesto-visual"><figure className="manifesto-photo"><Image src="/images/hoodie.webp" alt="Quiet confidence in a heavyweight ivory hoodie" fill sizes="(max-width: 767px) 85vw, 38vw" /></figure><figure className="fabric-photo"><Image src="/images/fabric.webp" alt="Close-up of textured black heavyweight cotton" fill sizes="(max-width: 767px) 35vw, 16vw" /><figcaption>IT’S ALL IN THE DETAILS.</figcaption></figure><p className="image-caption">CONSIDERED SILHOUETTES. EVERYDAY ATTITUDE.</p></div></div>
      </section>
      <section className="collection" id="collection" aria-labelledby="collection-heading"><div className="collection-header"><div><span className="eyebrow">A FIRST LOOK</span><h2 id="collection-heading">THE FIRST DROP.</h2></div><div className="collection-intro"><p>Something different is in the making.</p><span className="eyebrow">FOUR ESSENTIALS. ONE MINDSET.</span></div></div><div className="collection-viewport" tabIndex={0} role="region" aria-label="Collection preview. Swipe or use arrow keys to browse." data-lenis-prevent><div className="collection-track">{collection.map((item, i) => <article className="collection-panel" key={item.name}><div className="collection-image"><Image src={`/images/${item.image}.webp`} alt={item.alt} fill sizes="(max-width: 767px) 84vw, (max-width: 1023px) 45vw, 35vw" className={item.className || ''} /><div className="panel-labels"><span>DROP 01</span><span>COMING SOON</span></div></div><div className="panel-title"><span className="panel-number">0{i + 1}</span><h3>{item.name}</h3><ArrowUpRight size={20} strokeWidth={1} aria-hidden="true" /></div><p className="panel-detail">{item.detail}</p></article>)}</div></div><div className="collection-foot"><span>DESIGNED FOR INDIVIDUALITY.</span><span className="collection-scroll-hint">SCROLL TO DISCOVER <span aria-hidden="true">⟶</span></span><span className="collection-swipe-hint">SWIPE TO DISCOVER <span aria-hidden="true">⟶</span></span></div></section>
      <section className="signature" aria-label="Hoodloo. Wear your own rules."><span className="signature-label eyebrow">NO RULES. JUST</span><div className="signature-word" aria-hidden="true">HOODLOO</div><span className="signature-label eyebrow">A DIFFERENT KIND OF EVERYDAY.</span></section>
      <section className="launch section-padding" aria-labelledby="launch-heading"><div className="launch-header"><span className="eyebrow">THE BEGINNING OF SOMETHING DIFFERENT.</span><Asterisk size={36} strokeWidth={1} aria-hidden="true" /></div><h2 id="launch-heading" data-reveal>THE WAIT WILL<br />BE WORTH IT.</h2><Countdown /></section>
      <section className="early-access section-padding" id="early-access" aria-labelledby="access-heading"><div className="access-copy"><span className="eyebrow">YOUR INVITATION TO THE INNER CIRCLE</span><h2 id="access-heading" data-reveal>FIRST IN.<br />FIRST TO WEAR.</h2><p>Get exclusive launch updates, early access to our first collection and members-only announcements.</p><span className="access-signoff">GOOD TASTE. GREAT COMPANY.</span></div><WaitlistForm /></section>
      <section className="community" id="community" aria-labelledby="community-heading"><Image src="/images/community.webp" alt="Three friends in black, ivory and charcoal streetwear on a concrete rooftop" fill sizes="100vw" /><div className="community-shade" /><div className="community-content"><span className="eyebrow">THIS IS JUST THE BEGINNING.</span><h2 id="community-heading">MORE THAN CLOTHING.<br />A WAY TO SHOW UP.</h2><p>Follow the journey. Witness the first drop.</p>{brand.instagram ? <a className="button button-outline" href={brand.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={17} /><span>FOLLOW HOODLOO ON INSTAGRAM</span><ArrowUpRight size={18} /></a> : <a className="button button-outline" href="#early-access"><span>BE PART OF THE JOURNEY</span><ArrowUpRight size={18} /></a>}</div><span className="community-corner">THE WORLD IS YOURS TO WEAR.</span></section>
    </main><SiteFooter />
  </>;
}
