import type { Metadata } from 'next';
import HomeSwitch from '@/components/HomeSwitch';

const DESCRIPTION =
  'Asset-backed, ethical finance in Uzbekistan: track record, partnership terms and an AI-enabled process, for institutional investors.';

// The home route opens on the English investor page, so its metadata is the investor page's.
export const metadata: Metadata = {
  title: 'Belvest — Investor relations',
  description: DESCRIPTION,
  alternates: { canonical: 'https://belvest.uz/' },
  openGraph: {
    title: 'Belvest — Investor relations',
    description: DESCRIPTION,
    url: 'https://belvest.uz/',
    siteName: 'Belvest',
    locale: 'en_US',
    type: 'website',
  },
};

export default function Home() {
  return <HomeSwitch />;
}
