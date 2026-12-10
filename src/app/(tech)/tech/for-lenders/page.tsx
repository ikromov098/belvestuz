import type { Metadata } from 'next';
import { LendersPage } from '@/components/tech/pages';

export const metadata: Metadata = {
  title: 'For lenders — Belvest Tech',
  alternates: { canonical: 'https://belvest.uz/tech/for-lenders/' },
};

export default function Page() {
  return <LendersPage />;
}
