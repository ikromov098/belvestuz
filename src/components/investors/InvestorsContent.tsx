import { LEADERSHIP_TEAM } from '@/data/team';
import { AUDITOR, AUM, FX_LINE, IR_EMAIL, LICENCE_STATUS } from '@/data/investor-config';
import InvestorHeader from '@/components/investors/InvestorHeader';
import InvestorFooter from '@/components/investors/InvestorFooter';
import InvestorContactForm from '@/components/investors/InvestorContactForm';
import SetDocumentLang from '@/components/investors/SetDocumentLang';

const TRACK_RECORD: { value: string; label: string }[] = [
  { value: '1,140+', label: 'Facilities funded' },
  { value: '1,090+', label: 'Customers served' },
  { value: '$2.6M+', label: 'Amount financed' },
  { value: '300+', label: 'Facilities fully repaid' },
];
if (AUM) TRACK_RECORD.push({ value: AUM, label: 'Assets under management' });

const TODAY_NEXT = [
  {
    tag: 'Today',
    title: 'Consumer and vehicle finance',
    body: 'Phones through a retail store and an electronics market, plus cars and a small number of homes. Phones carry a remote lock.',
  },
  {
    tag: 'Next',
    title: 'Small-business lanes, piloted in 2027',
    body: 'Gym equipment, delivery motorbikes, taxi vehicles and distributor inventory.',
  },
];

const TERMS: [string, string][] = [
  ['Model', 'Profit-sharing at an agreed ratio. No fixed or guaranteed return.'],
  ['Contracting entity', 'SEBZOR MOLIYA KSh, trading as Belvest.'],
  ['Currency', FX_LINE ? `USD or UZS. ${FX_LINE}` : 'USD or UZS.'],
  ['Tenor', 'Agreed per partner.'],
  ['Distributions', 'Quarterly; paid out or reinvested.'],
  ['Reporting', 'Quarterly report; monthly portfolio data on request.'],
  ...(AUDITOR ? ([['Auditor', AUDITOR]] as [string, string][]) : []),
  ...(LICENCE_STATUS ? ([['Licence status', LICENCE_STATUS]] as [string, string][]) : []),
  ['Ticket size', 'By discussion.'],
];

const MARKET_FACTS: { value: string; title: string; body?: string }[] = [
  { value: '61%', title: 'ready to use ethical finance' },
  {
    value: 'ZRU-1126',
    title: 'in force since 29 June 2026',
    body: 'A clear legal basis for asset-backed and profit-sharing finance, with tax neutrality.',
  },
];

// AI steps use only what the owner-approved technology flow (2 Dec 2026) marks live.
const DEAL_STEPS = [
  { n: '01', title: 'Enquiry', body: 'An AI sales assistant answers day and night, quotes from set terms and passes every lead to sales.' },
  { n: '02', title: 'Application', body: 'Customers apply in Telegram. A selfie is checked with the national digital ID service.' },
  { n: '03', title: 'Review', body: 'Credit bureau, enforcement and card data in one application card. A person decides.' },
  { n: '04', title: 'Contract', body: 'Contract drafted from the application and signed in the office. Belvest typically pays the merchant.' },
  { n: '05', title: 'Servicing', body: 'Ledger synced every 15 minutes, day-before reminders, a daily collections agent and AI calls in Uzbek.' },
];

const NDA_ITEMS = [
  'Portfolio performance and arrears',
  'Vintage analysis and loan tape',
  'Unit economics and financial model',
  'Financial statements',
  'Compliance review',
  'Current raise and terms',
];

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className="text-xs font-semibold uppercase tracking-[0.18em]"
      style={{ color: light ? 'rgba(255,240,204,0.62)' : '#16685B' }}
    >
      {children}
    </p>
  );
}

export default function InvestorsContent() {
  return (
    <div lang="en" className="min-h-screen overflow-x-hidden" style={{ backgroundColor: '#FFFFFF', color: '#0D1F1D' }}>
      <SetDocumentLang lang="en" />
      <InvestorHeader />

      {/* 1. Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundColor: '#003332',
          backgroundImage:
            "linear-gradient(90deg, rgba(0,45,46,0.97) 0%, rgba(0,51,50,0.92) 48%, rgba(0,51,50,0.62) 100%), url('/investors/hero-pattern.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <h1
              className="max-w-2xl text-3xl font-extrabold leading-[1.1] sm:text-5xl lg:text-[3.4rem]"
              style={{ color: '#FFF0CC' }}
            >
              Asset-backed, ethical finance in Uzbekistan.
            </h1>
            <p
              className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'rgba(255,240,204,0.78)' }}
            >
              Belvest finances phones, vehicles and homes at a fixed price disclosed up front. We usually
              pay the merchant on the customer’s behalf and collect instalments,
              and we partner with institutional investors on agreed terms.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="depth-btn inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-sm font-bold"
                style={{ backgroundColor: '#FFF0CC', color: '#004445' }}
              >
                Request the investor pack
              </a>
              <a
                href={`mailto:${IR_EMAIL}?subject=Investor%20enquiry`}
                className="inline-flex items-center justify-center rounded-xl border px-7 py-3.5 text-sm font-bold"
                style={{ borderColor: 'rgba(255,240,204,0.45)', color: '#FFF0CC' }}
              >
                Email investor relations
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Track record */}
      <section id="track-record" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <Eyebrow>Track record</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl" style={{ color: '#0D1F1D' }}>
              Portfolio to date
            </h2>
          </div>

          <dl
            className="mt-10 grid gap-px overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-4"
            style={{ backgroundColor: 'rgba(22,104,91,0.25)', border: '1px solid rgba(22,104,91,0.25)' }}
          >
            {TRACK_RECORD.map((item) => (
              <div key={item.label} className="flex flex-col-reverse justify-end bg-white p-6">
                <dt className="mt-1 text-sm font-semibold" style={{ color: '#4A6B67' }}>
                  {item.label}
                </dt>
                <dd className="text-3xl font-extrabold tabular-nums sm:text-4xl" style={{ color: '#004445' }}>
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 max-w-4xl text-sm leading-relaxed" style={{ color: '#4A6B67' }}>
            Average ticket: about $1,000 for phones and $12,000 for vehicles. Typical tenor: 6 months
            for phones, 12 months for vehicles. Book by balance: vehicles 60%, phones 22%, housing 18%.
          </p>
        </div>
      </section>

      {/* 3. What we finance */}
      <section id="book" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" style={{ backgroundColor: '#F7FBF9' }}>
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <Eyebrow>What we finance</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl" style={{ color: '#0D1F1D' }}>
              Secured on the financed asset until the last instalment
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {TODAY_NEXT.map((item) => (
              <article
                key={item.tag}
                className="flex flex-col rounded-2xl bg-white p-6"
                style={{ border: '1px solid rgba(22,104,91,0.35)' }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: '#548870' }}>
                  {item.tag}
                </p>
                <h3 className="mt-2 text-xl font-extrabold" style={{ color: '#004445' }}>
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: '#4A6B67' }}>
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Partnership terms */}
      <section id="terms" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" style={{ backgroundColor: '#003332' }}>
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <Eyebrow light>Partnership terms</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl" style={{ color: '#FFF0CC' }}>
              How we work with institutional partners
            </h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: 'rgba(255,240,204,0.72)' }}>
              Amount, tenor and profit ratio are agreed with each partner and set in a written
              agreement.
            </p>
          </div>

          <dl
            className="mt-10 rounded-2xl px-5 sm:px-6"
            style={{ backgroundColor: 'rgba(255,240,204,0.05)', border: '1px solid rgba(255,240,204,0.18)' }}
          >
            {TERMS.map(([term, text], index) => (
              <div
                key={term}
                className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
                style={index > 0 ? { borderTop: '1px solid rgba(255,240,204,0.14)' } : undefined}
              >
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] sm:pt-0.5" style={{ color: 'rgba(255,240,204,0.6)' }}>
                  {term}
                </dt>
                <dd className="text-sm leading-relaxed" style={{ color: '#FFF0CC' }}>
                  {text}
                </dd>
              </div>
            ))}
          </dl>

        </div>
      </section>

      {/* 5. Market */}
      <section id="market" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <Eyebrow>The market</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl" style={{ color: '#0D1F1D' }}>
              Demand for ethical finance, and a legal framework now in place
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {MARKET_FACTS.map((fact) => (
              <article
                key={fact.value}
                className="rounded-2xl border p-6"
                style={{ borderColor: 'rgba(22,104,91,0.35)', backgroundColor: '#F7FBF9' }}
              >
                <p className="text-2xl font-extrabold" style={{ color: '#004445' }}>{fact.value}</p>
                <h3 className="mt-2 text-sm font-bold" style={{ color: '#0D1F1D' }}>{fact.title}</h3>
                {fact.body && (
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: '#4A6B67' }}>{fact.body}</p>
                )}
              </article>
            ))}
          </div>

          <p
            className="mt-5 rounded-2xl px-6 py-5 text-sm font-semibold leading-relaxed"
            style={{ backgroundColor: '#004445', color: '#FFF0CC' }}
          >
            We see no dominant digital provider of ethical business finance yet.
          </p>
        </div>
      </section>

      {/* 6. How a deal works */}
      <section id="process" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" style={{ backgroundColor: '#F7FBF9' }}>
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <Eyebrow>How a deal works</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl" style={{ color: '#0D1F1D' }}>
              AI-enabled, from first message to last instalment
            </h2>
          </div>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DEAL_STEPS.map((step) => (
              <li key={step.n} className="rounded-2xl border bg-white p-5" style={{ borderColor: 'rgba(22,104,91,0.3)' }}>
                <span className="text-xs font-bold tracking-widest" style={{ color: '#548870' }}>{step.n}</span>
                <h3 className="mt-2 text-sm font-bold" style={{ color: '#0D1F1D' }}>{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: '#4A6B67' }}>{step.body}</p>
              </li>
            ))}
          </ol>

          <p className="mt-6 max-w-4xl text-sm leading-relaxed" style={{ color: '#4A6B67' }}>
            Fixed rules set amounts and due dates. AI handles intake and servicing, never credit
            decisions; automated messages are capped, have a stop switch, and people take every exception.
          </p>
        </div>
      </section>

      {/* 7. Team */}
      <section id="team" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <Eyebrow>Team</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl" style={{ color: '#0D1F1D' }}>
              Audit, governance and operating experience
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {LEADERSHIP_TEAM.map((member) => (
              <article
                key={member.id}
                className="flex flex-col rounded-2xl p-6"
                style={{ border: '1px solid #16685B', backgroundColor: '#FFFFFF' }}
              >
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full text-lg font-bold"
                  style={{ backgroundColor: '#004445', color: '#FFF0CC' }}
                  aria-hidden="true"
                >
                  {member.initials}
                </div>
                <h3 className="mt-5 text-lg font-extrabold" style={{ color: '#0D1F1D' }}>{member.en.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider" style={{ color: '#548870' }}>
                  {member.en.role}
                </p>
                <p className="mt-3 text-xs leading-relaxed" style={{ color: '#4A6B67' }}>{member.en.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Under NDA */}
      <section id="contact" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" style={{ backgroundColor: '#F7FBF9' }}>
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <Eyebrow>Investor pack</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl" style={{ color: '#0D1F1D' }}>
              Request the investor pack
            </h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: '#4A6B67' }}>
              Shared under NDA:
            </p>
            <ul className="mt-5 space-y-2.5">
              {NDA_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm" style={{ color: '#0D1F1D' }}>
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: '#548870' }}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm" style={{ color: '#4A6B67' }}>
              Or email{' '}
              <a
                href={`mailto:${IR_EMAIL}?subject=Investor%20enquiry`}
                className="font-semibold underline"
                style={{ color: '#004445' }}
              >
                {IR_EMAIL}
              </a>
              .
            </p>
          </div>

          <InvestorContactForm />
        </div>
      </section>

      <InvestorFooter />
    </div>
  );
}
