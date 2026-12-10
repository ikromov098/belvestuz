'use client';

import { useLocale } from './locale';
import { DemoPage } from './demo-form';
import {
  AboutContent,
  CaseSection,
  ControlSection,
  CtaSection,
  FinanceSection,
  FlowDiagram,
  InnerHeader,
  Integrations,
  ModulesSection,
  ProblemSection,
  SecuritySection,
} from './sections';

export function PlatformPage() {
  const { t } = useLocale();
  return (
    <>
      <InnerHeader tag={t.platformTag} title={t.platformTitle} body={t.platformBody} demo />
      <div className="bg-hero">
        <FlowDiagram />
      </div>
      <ModulesSection showHeading={false} />
      <Integrations />
      <CtaSection />
    </>
  );
}

export function LendersPage() {
  const { t } = useLocale();
  return (
    <>
      <InnerHeader tag={t.controlTag} title={t.controlTitle} body={t.controlBody} demo />
      <ProblemSection />
      <FinanceSection />
      <ControlSection />
      <CaseSection />
      <CtaSection />
    </>
  );
}

export function SecurityPage() {
  const { t } = useLocale();
  return (
    <>
      <InnerHeader tag={t.securityTag} title={t.securityTitle} body={t.securityBody} />
      <SecuritySection heading={false} />
      <Integrations />
      <CtaSection />
    </>
  );
}

export function AboutPage() {
  const { t } = useLocale();
  return (
    <>
      <InnerHeader tag={t.aboutTag} title={t.aboutTitle} body={t.aboutBody} />
      <AboutContent />
      <CaseSection />
      <CtaSection />
    </>
  );
}

export { DemoPage as ContactPage };
