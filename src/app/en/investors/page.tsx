import type { Metadata } from 'next';
import InvestorsContent from '@/components/investors/InvestorsContent';

const DESCRIPTION =
  'Asset-backed, ethical finance in Uzbekistan: track record, partnership terms and an AI-enabled process, for institutional investors.';

export const metadata: Metadata = {
  title: 'Belvest — Investor relations',
  description: DESCRIPTION,
  alternates: { canonical: 'https://belvest.uz/en/investors/' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Belvest — Investor relations',
    description: DESCRIPTION,
    url: 'https://belvest.uz/en/investors/',
    siteName: 'Belvest',
    locale: 'en_US',
    type: 'website',
  },
};

export default function InvestorsPage() {
  return <InvestorsContent />;
}
