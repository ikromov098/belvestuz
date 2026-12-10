import type { Metadata } from 'next';
import { AboutPage } from '@/components/tech/pages';

export const metadata: Metadata = {
  title: 'About Belvest Tech — Fintech software from Uzbekistan',
  alternates: { canonical: 'https://belvest.uz/tech/about/' },
};

export default function Page() {
  return <AboutPage />;
}
