import type { Metadata } from 'next';
import { ContactPage } from '@/components/tech/pages';

export const metadata: Metadata = {
  title: 'Request a Belvest Tech demo',
  alternates: { canonical: 'https://belvest.uz/tech/contact/' },
};

export default function Page() {
  return <ContactPage />;
}
