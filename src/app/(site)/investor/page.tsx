import type { Metadata } from 'next';
import HomeSwitch from '@/components/HomeSwitch';

const DESCRIPTION =
  'Asset-backed, ethical finance in Uzbekistan: track record, partnership terms and an AI-enabled process, for institutional investors.';

// /investor (the former home route) opens on the English investor page, so its metadata is the investor page's.
export const metadata: Metadata = {
  title: 'Belvest — Investor relations',
  description: DESCRIPTION,
  alternates: { canonical: 'https://belvest.uz/investor/' },
  openGraph: {
    title: 'Belvest — Investor relations',
    description: DESCRIPTION,
    url: 'https://belvest.uz/investor/',
    siteName: 'Belvest',
    locale: 'en_US',
    type: 'website',
  },
};

export default function InvestorHome() {
  return <HomeSwitch />;
}
