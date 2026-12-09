'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export function Experience() {
  const curtain = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const nav = document.querySelector('.site-nav');
    const updateNav = () => nav?.classList.toggle('scrolled', window.scrollY > 32);
    updateNav(); window.addEventListener('scroll', updateNav, { passive: true });
    let firstVisit = true;
    try { firstVisit = sessionStorage.getItem('hoodloo-intro') !== 'seen'; sessionStorage.setItem('hoodloo-intro', 'seen'); } catch { /* Storage can be blocked. The page still works. */ }
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const intro = curtain.current;
      if (firstVisit && intro) {
        gsap.set(intro, { display: 'grid' });
        gsap.timeline().fromTo('.intro-letter', { yPercent: 105 }, { yPercent: 0, duration: .45, stagger: .055, ease: 'power3.out' }).to(intro, { yPercent: -100, duration: .65, ease: 'power3.inOut', delay: .15 }).set(intro, { display: 'none' });
      }
      gsap.from('.hero-title .line > span', { yPercent: 110, duration: 1, stagger: .13, ease: 'power4.out', delay: firstVisit ? .95 : .12 });
      gsap.from('.hero-photo', { scale: 1.06, duration: 1.8, ease: 'power2.out' });
      gsap.to('.hero-photo', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(element => {
        gsap.from(element, { y: 36, opacity: 0, duration: .9, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 91%', once: true } });
      });
      gsap.fromTo('.manifesto-photo img', { yPercent: -4, scale: 1.08 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.manifesto-photo', start: 'top bottom', end: 'bottom top', scrub: true } });
      const signature = gsap.timeline({ scrollTrigger: { trigger: '.signature', start: 'top 75%', end: 'bottom 20%', scrub: 1 } });
      signature.to('.signature', { backgroundColor: '#111111', duration: 1 }, 0).fromTo('.signature-word', { scale: .9, backgroundSize: '100%' }, { scale: 1.16, backgroundSize: '130%', duration: 1 }, 0).to('.signature-label', { color: '#f4f1eb' }, 0);
    });
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: { offset: -80 } });
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
      const track = document.querySelector<HTMLElement>('.collection-track');
      const viewport = document.querySelector<HTMLElement>('.collection-viewport');
      if (track && viewport) {
        gsap.to(track, { x: () => -(track.scrollWidth - viewport.clientWidth), ease: 'none', scrollTrigger: { trigger: '.collection', start: 'top 80px', end: () => `+=${track.scrollWidth - viewport.clientWidth}`, pin: true, scrub: 1, invalidateOnRefresh: true } });
      }
      const listeners: Array<() => void> = [];
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach(button => {
        const move = (event: MouseEvent) => { const rect = button.getBoundingClientRect(); gsap.to(button, { x: (event.clientX - rect.left - rect.width / 2) * .09, y: (event.clientY - rect.top - rect.height / 2) * .15, duration: .3 }); };
        const reset = () => gsap.to(button, { x: 0, y: 0, duration: .4 });
        button.addEventListener('mousemove', move); button.addEventListener('mouseleave', reset);
        listeners.push(() => { button.removeEventListener('mousemove', move); button.removeEventListener('mouseleave', reset); gsap.killTweensOf(button); gsap.set(button, { clearProps: 'transform' }); });
      });
      return () => { listeners.forEach(fn => fn()); gsap.ticker.remove(raf); lenis.destroy(); };
    });
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => { mm.revert(); window.removeEventListener('scroll', updateNav); window.removeEventListener('load', refresh); };
  }, []);
  return <div className="intro" ref={curtain} aria-hidden="true"><div className="intro-word">{'HOODLOO'.split('').map((letter, i) => <span key={i} className="intro-letter">{letter}</span>)}</div><span className="intro-caption">INDEPENDENT BY DESIGN.</span></div>;
}
