'use client';

import { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { IR_EMAIL } from '@/data/investor-config';
import { isEmail } from '@/lib/investor-enquiry';

// Collects only an email address: no attribution, no cookies, no analytics. The browser posts to
// our own /api/investor-enquiry route, which forwards it to investor relations.
export default function InvestorContactForm() {
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot, left empty by people
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFailed(false);
    if (!isEmail(email.trim())) {
      setError('Please enter a valid email.');
      return;
    }
    setError('');

    setSending(true);
    let ok = false;
    try {
      const res = await fetch('/api/investor-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), website }),
        signal: AbortSignal.timeout(15000),
      });
      const data = res.ok ? await res.json().catch(() => null) : null;
      ok = data?.ok === true;
    } catch {
      ok = false;
    }
    setSending(false);
    if (ok) setSent(true);
    else setFailed(true);
  }

  if (sent) {
    return (
      <div
        className="flex min-h-[200px] flex-col items-center justify-center rounded-2xl p-8 text-center"
        style={{ backgroundColor: '#FFFFFF', border: '1px solid #16685B' }}
        role="status"
      >
        <div
          className="mb-5 flex h-14 w-14 items-center justify-center rounded-full"
          style={{ backgroundColor: 'rgba(0,68,69,0.10)' }}
        >
          <Check size={26} style={{ color: '#004445' }} />
        </div>
        <p className="text-xl font-extrabold" style={{ color: '#0D1F1D' }}>
          Thank you. We reply within two business days.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="min-w-0 rounded-2xl p-5 sm:p-8"
      style={{ backgroundColor: '#FFFFFF', border: '1px solid #16685B' }}
      noValidate
    >
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider" style={{ color: '#0D1F1D' }}>
          Email
        </span>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          maxLength={200}
          placeholder="you@institution.com"
          className="w-full rounded-lg px-3.5 py-3 text-base outline-none sm:text-sm"
          style={{ border: '1.5px solid #16685B', color: '#0D1F1D', backgroundColor: '#FFFFFF' }}
          aria-invalid={Boolean(error)}
        />
        {error && (
          <span className="mt-1 block text-xs" style={{ color: '#C62828' }}>
            {error}
          </span>
        )}
      </label>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      {failed && (
        <p className="mt-4 text-sm leading-relaxed" style={{ color: '#C62828' }} role="alert">
          We could not send your request. Please email{' '}
          <a href={`mailto:${IR_EMAIL}?subject=Investor%20enquiry`} className="font-semibold underline">
            {IR_EMAIL}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold transition-opacity disabled:opacity-70"
        style={{ backgroundColor: '#004445', color: '#FFFFFF', cursor: sending ? 'default' : 'pointer' }}
      >
        {sending && <Loader2 size={16} className="animate-spin" />}
        {sending ? 'Sending…' : 'Request the investor pack'}
      </button>

      <p className="mt-4 text-xs leading-relaxed" style={{ color: '#4A6B67' }}>
        We use your email only to reply.
      </p>
    </form>
  );
}
