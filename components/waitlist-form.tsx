'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight, Check, LoaderCircle } from 'lucide-react';
import { waitlistSchema } from '@/lib/waitlist-schema';

type FieldErrors = Partial<Record<'firstName' | 'email' | 'phone' | 'consent', string[]>>;
export function WaitlistForm() {
  const startedAt = useRef(0);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'loading') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = { firstName: String(data.get('firstName') || ''), email: String(data.get('email') || ''), phone: String(data.get('phone') || ''), consent: data.get('consent') === 'on', website: String(data.get('website') || ''), startedAt: startedAt.current || Date.now() };
    const parsed = waitlistSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors(fieldErrors); setStatus('error'); setMessage('A few details need your attention.');
      const first = Object.keys(fieldErrors)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({}); setStatus('loading'); setMessage('');
    try {
      const response = await fetch('/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(15000) });
      const result = await response.json();
      if (!response.ok) { setErrors(result.errors || {}); throw new Error(result.message || 'Something went wrong. Please try again.'); }
      setStatus('success');
    } catch (error) {
      setStatus('error'); setMessage(error instanceof Error && error.name !== 'TimeoutError' ? error.message : 'The connection timed out. Please try again.');
    }
  }
  if (status === 'success') return <div className="form-success" role="status"><Check size={32} strokeWidth={1} /><h3>YOU’RE ON THE LIST.</h3><p>Welcome to the Hoodloo community. You’ll be among the first to know when we go live.</p></div>;
  return <form className="waitlist-form" onSubmit={submit} noValidate onFocusCapture={() => { if (!startedAt.current) startedAt.current = Date.now(); }} aria-busy={status === 'loading'}>
    <div className="field"><label htmlFor="firstName">First name <span>*</span></label><input id="firstName" name="firstName" autoComplete="given-name" maxLength={80} required placeholder="Your first name" aria-invalid={!!errors.firstName} aria-describedby={errors.firstName ? 'firstName-error' : undefined} />{errors.firstName && <p className="field-error" id="firstName-error">{errors.firstName[0]}</p>}</div>
    <div className="field"><label htmlFor="email">Email address <span>*</span></label><input id="email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="Your email address" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />{errors.email && <p className="field-error" id="email-error">{errors.email[0]}</p>}</div>
    <div className="field"><label htmlFor="phone">WhatsApp number <span>(optional)</span></label><div className="phone-input"><span>+91</span><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" maxLength={25} placeholder="Your mobile number" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} /></div>{errors.phone && <p className="field-error" id="phone-error">{errors.phone[0]}</p>}</div>
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <div className="consent"><input id="consent" name="consent" type="checkbox" required aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'consent-error' : undefined} /><label htmlFor="consent">I agree to receive launch news and promotional updates by email and, if provided, WhatsApp. I can unsubscribe anytime. <a href="/privacy">Privacy Policy</a></label></div>
    {errors.consent && <p className="field-error" id="consent-error">{errors.consent[0]}</p>}
    <button className="button button-light form-button" type="submit" disabled={status === 'loading'}><span>{status === 'loading' ? 'JOINING THE CIRCLE' : 'JOIN THE INNER CIRCLE'}</span>{status === 'loading' ? <LoaderCircle className="spinner" size={19} /> : <ArrowUpRight size={20} strokeWidth={1.5} />}</button>
    <p className={`form-message ${status === 'error' ? 'error' : ''}`} aria-live="polite" role={status === 'error' ? 'alert' : undefined}>{message || 'Just the good stuff. No unnecessary noise.'}</p>
    <noscript><p>Enable JavaScript to join the waitlist.</p></noscript>
  </form>;
}
