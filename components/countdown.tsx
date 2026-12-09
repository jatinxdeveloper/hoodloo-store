'use client';
import { useEffect, useState } from 'react';
import { LAUNCH_DATE } from '@/lib/config';
export function Countdown() {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    if (!LAUNCH_DATE) return;
    const target = Date.parse(LAUNCH_DATE);
    const tick = () => setRemaining(Math.max(0, target - Date.now()));
    tick(); const timer = setInterval(tick, 1000); return () => clearInterval(timer);
  }, []);
  if (!LAUNCH_DATE || remaining === null) return <div className="launch-placeholder"><p>GOOD THINGS TAKE TIME.</p><span className="eyebrow">DROP 01 — COMING SOON.</span></div>;
  if (remaining === 0) return <div className="launch-placeholder"><p>THE NEXT CHAPTER IS CLOSE.</p><span className="eyebrow">STAY TUNED FOR THE FIRST DROP.</span></div>;
  const values = [Math.floor(remaining / 86400000), Math.floor(remaining / 3600000) % 24, Math.floor(remaining / 60000) % 60, Math.floor(remaining / 1000) % 60];
  return <div className="countdown" role="timer" aria-live="off" aria-label="Time until the first drop">{values.map((value, index) => <div key={index}><strong>{String(value).padStart(2, '0')}</strong><span>{['Days', 'Hours', 'Minutes', 'Seconds'][index]}</span></div>)}</div>;
}
