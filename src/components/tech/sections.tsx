"use client";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BadgeCheck,
  Blocks,
  Check,
  CircleCheck,
  CreditCard,
  Database,
  FileCheck2,
  Fingerprint,
  Inbox,
  LockKeyhole,
  MapPin,
  MessageCircle,
  ScanLine,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Workflow,
} from "lucide-react";
import { ButtonLink } from "./ui";
import { useLocale } from "./locale";
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="status-dot" />
      {children}
    </div>
  );
}
export function DemoLink() {
  const { t } = useLocale();
  return (
    <ButtonLink href="/tech/contact/" variant="cta">
        {t.demo}
        <ArrowUpRight size={15} />
    </ButtonLink>
  );
}
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list list-none p-0">
      {items.map((item) => (
        <li key={item}>
          <CircleCheck size={16} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
const flowIcons = [Inbox, ScanLine, UsersRound, CreditCard];
export function FlowDiagram() {
  const { t } = useLocale();
  return (
    <div className="flow-diagram site-container">
      <div className="flow-heading">
        <span>{t.system}</span>
        <span>
          <span className="status-dot" />
          {t.live}
        </span>
      </div>
      <div className="flow-grid">
        {t.flow.map((stage, i) => {
          const Icon = flowIcons[i] ?? Inbox;
          return (
            <div key={stage} className={`flow-stage${i === 2 ? " lender-stage" : ""}`}>
              <div className="flow-stage-top">
                <span className="flow-icon">
                  <Icon size={17} />
                </span>
                <span className="flow-number">0{i + 1}</span>
              </div>
              <h3>{stage}</h3>
              <p>{t.flowSub[i]}</p>
              <div className="flow-tag">
                {i === 2 ? <ShieldCheck size={12} /> : <Sparkles size={12} />}
                <span>{t.flowTags[i]}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export function Integrations() {
  const { t } = useLocale();
  return (
    <section className="integration-section">
      <div className="site-container">
        <p className="integration-label">{t.integrationsEyebrow}</p>
        <div className="integration-logos">
          <span className="integration-logo">
            <Fingerprint size={22} />
            MyID
          </span>
          <span className="integration-logo">KATM</span>
          <span className="integration-logo">1C</span>
          <span className="integration-logo">
            Bitrix24
            <Blocks size={18} />
          </span>
          <span className="integration-logo">
            <CreditCard size={20} />
            UZCARD
          </span>
          <span className="integration-logo">humo</span>
          <span className="integration-logo">
            <MessageCircle size={20} />
            SMS
          </span>
        </div>
      </div>
    </section>
  );
}
export function ProblemSection() {
  const { t } = useLocale();
  return (
    <section className="page-section">
      <div className="site-container two-column">
        <div>
          <Eyebrow>{t.problemTag}</Eyebrow>
          <h2 className="section-heading">{t.problemTitle}</h2>
        </div>
        <div>
          <p className="section-body">{t.problemBody}</p>
          <CheckList items={t.problemPoints} />
        </div>
      </div>
    </section>
  );
}
const moduleIcons = [Inbox, FileCheck2, CreditCard, AudioLines, Workflow];
export function ModulesSection({ showHeading = true }: { showHeading?: boolean }) {
  const { t } = useLocale();
  return (
    <section className="page-section soft-section">
      <div className="site-container">
        {showHeading && (
          <div className="section-heading-row">
            <div>
              <Eyebrow>{t.platformTag}</Eyebrow>
              <h2 className="section-heading">{t.platformTitle}</h2>
              <p className="section-body">{t.platformBody}</p>
            </div>
            <ButtonLink href="/tech/platform/" variant="subtle">
                {t.learn}
                <ArrowRight />
              </ButtonLink>
          </div>
        )}
        <div className="module-grid">
          {t.modules.map((m, i) => {
            const Icon = moduleIcons[i] ?? Blocks;
            return (
              <article className="module-card" key={m.name}>
                <div className="module-top">
                  <span className="module-icon">
                    <Icon size={21} />
                  </span>
                  <span className="module-index">0{i + 1}</span>
                </div>
                <div className="module-name">{m.name}</div>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <div className="module-tags">
                  {m.tags.map((tag) => (
                    <span key={tag}>
                      <Check size={10} />
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function FinanceSection() {
  const { t } = useLocale();
  return (
    <section className="page-section dark-section">
      <div className="site-container two-column">
        <div>
          <Eyebrow>{t.financeTag}</Eyebrow>
          <h2 className="section-heading">{t.financeTitle}</h2>
          <p className="section-body">{t.financeBody}</p>
          <CheckList items={t.financePoints} />
        </div>
        <div className="contract-visual" aria-hidden="true">
          <div className="contract-sheet">
            <div className="flex items-center justify-between">
              <FileCheck2 size={23} />
              <span className="text-xs font-bold">MURABAHA</span>
            </div>
            <div className="contract-line" />
            <div className="contract-line" />
            <div className="contract-line" />
            <div className="contract-chart">
              {Array.from({ length: 6 }, (_, i) => (
                <span key={i} />
              ))}
            </div>
          </div>
          <div className="contract-stamp">
            <BadgeCheck size={23} />
            <span>Belvest Tech</span>
          </div>
        </div>
      </div>
    </section>
  );
}
export function ControlSection() {
  const { t } = useLocale();
  return (
    <section className="page-section">
      <div className="site-container two-column">
        <div>
          <Eyebrow>{t.controlTag}</Eyebrow>
          <h2 className="section-heading">{t.controlTitle}</h2>
        </div>
        <div>
          <p className="section-body">{t.controlBody}</p>
          <CheckList items={t.controlPoints} />
        </div>
      </div>
    </section>
  );
}
const securityIcons = [MapPin, LockKeyhole, FileCheck2, ShieldCheck];
export function SecuritySection({ heading = true }: { heading?: boolean }) {
  const { t } = useLocale();
  return (
    <section className="page-section soft-section">
      <div className="site-container">
        {heading && (
          <>
            <Eyebrow>{t.securityTag}</Eyebrow>
            <h2 className="section-heading">{t.securityTitle}</h2>
            <p className="section-body">{t.securityBody}</p>
          </>
        )}
        <div className="security-grid">
          {t.securityItems.map((item, i) => {
            const Icon = securityIcons[i] ?? ShieldCheck;
            return (
              <article className="security-item" key={item.title}>
                <Icon size={23} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function CaseSection() {
  const { t } = useLocale();
  return (
    <section className="page-section">
      <div className="site-container two-column">
        <div>
          <Eyebrow>{t.caseTag}</Eyebrow>
          <h2 className="section-heading">{t.caseTitle}</h2>
          <p className="section-body">{t.caseBody}</p>
        </div>
        <div className="partner-panel">
          <img
            className="partner-logo"
            src="/tech/belvest-logo.webp"
            alt="Belvest"
            width="180"
            height="51"
            loading="lazy"
          />
          <p className="partner-badge">{t.caseBadge}</p>
          <div className="aum-value">~$5M</div>
          <p className="aum-label">{t.aum}</p>
          <p className="pilot-label">{t.pilot}</p>
          <div className="pilot-metrics">
            {t.pilotMetrics.map((m) => (
              <div key={m.label}>
                <strong>{m.value}</strong>
                <p>{m.label}</p>
              </div>
            ))}
          </div>
          <p className="pilot-disclaimer">{t.caseDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}
export function CtaSection() {
  const { t } = useLocale();
  return (
    <section className="cta-section">
      <div className="site-container">
        <h2>{t.ctaTitle}</h2>
        <p>{t.ctaBody}</p>
        <DemoLink />
      </div>
    </section>
  );
}
export function InnerHeader({
  tag,
  title,
  body,
  demo = false,
}: {
  tag: string;
  title: string;
  body: string;
  demo?: boolean;
}) {
  return (
    <section className="inner-page-header">
      <div className="site-container">
        <Eyebrow>{tag}</Eyebrow>
        <h1>{title}</h1>
        <p>{body}</p>
        {demo && <DemoLink />}
      </div>
    </section>
  );
}
export function AboutContent() {
  const { t } = useLocale();
  const teamIcons = [Database, Blocks, Workflow, UsersRound];
  return (
    <>
      <section className="page-section">
        <div className="site-container">
          <div className="two-column">
            <div>
              <Eyebrow>{t.software}</Eyebrow>
              <h2 className="section-heading">{t.aboutTitle}</h2>
              <p className="section-body">{t.legal}</p>
            </div>
            <p className="section-body">{t.aboutSecond}</p>
          </div>
          <div className="team-grid">
            {t.team.map((role, i) => {
              const Icon = teamIcons[i] ?? UsersRound;
              return (
                <div className="team-item" key={role}>
                  <Icon size={26} />
                  <h3>{role}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="page-section soft-section">
        <div className="site-container">
          <h2 className="section-heading">{t.regionTitle}</h2>
          <div className="region-list">
            {t.countries.map((country, i) => (
              <div className="region-item" key={country}>
                <h3>{country}</h3>
                <p>{i === 0 ? t.current : t.planned}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
