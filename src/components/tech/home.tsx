'use client';

import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { ButtonLink, btn } from './ui';
import { useLocale } from './locale';
import { INVESTOR_PATH } from './site-shell';
import {
  CaseSection,
  ControlSection,
  CtaSection,
  Eyebrow,
  FinanceSection,
  FlowDiagram,
  Integrations,
  ModulesSection,
  ProblemSection,
  SecuritySection,
} from './sections';

export default function TechHome() {
  const { t } = useLocale();
  return (
    <>
      <section className="hero-section">
        <div className="site-container hero-content fade-in">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h1 className="hero-title">
            {t.headline.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="hero-subhead">{t.subhead}</p>
          <div className="hero-buttons">
            <ButtonLink href="/tech/contact/" variant="cta">
              {t.demo}
              <ArrowUpRight />
            </ButtonLink>
            <ButtonLink href="/tech/for-lenders/" variant="subtle">
              {t.lenders}
              <ArrowUpRight />
            </ButtonLink>
            {/* The investor page is the other root layout: a plain link does the full page load. */}
            <a href={INVESTOR_PATH} className={btn('subtle')}>
              {t.investors}
              <ArrowUpRight />
            </a>
          </div>
          <p className="hero-note">
            <ShieldCheck size={13} />
            {t.heroNote}
          </p>
        </div>
        <FlowDiagram />
      </section>
      <Integrations />
      <ProblemSection />
      <ModulesSection />
      <FinanceSection />
      <ControlSection />
      <CaseSection />
      <SecuritySection />
      <CtaSection />
    </>
  );
}
