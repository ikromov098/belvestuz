import type { Metadata } from 'next';
import { PlatformPage } from '@/components/tech/pages';

export const metadata: Metadata = {
  title: 'The Belvest Tech platform — Origination to collections',
  alternates: { canonical: 'https://belvest.uz/tech/platform/' },
};

export default function Page() {
  return <PlatformPage />;
}
