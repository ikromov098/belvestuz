import type { Metadata } from 'next';
import TechHome from '@/components/tech/home';

export const metadata: Metadata = {
  title: 'Belvest Tech — AI lending operations',
  alternates: { canonical: 'https://belvest.uz/' },
};

export default function Home() {
  return <TechHome />;
}
