import type { Metadata } from 'next';
import { SecurityPage } from '@/components/tech/pages';

export const metadata: Metadata = {
  title: 'Architecture & security — Belvest Tech',
  alternates: { canonical: 'https://belvest.uz/tech/security/' },
};

export default function Page() {
  return <SecurityPage />;
}
