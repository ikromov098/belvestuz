import type { Metadata } from 'next';
import './tech.css';
import { LocaleProvider } from '@/components/tech/locale';
import { SiteShell } from '@/components/tech/site-shell';

// Belvest Tech (the software company) owns the home page and /tech/*. It is a separate root
// layout from the borrower and investor site in app/(site), so neither site's styles reach the
// other; moving between them is a full page load.
export const metadata: Metadata = {
  metadataBase: new URL('https://belvest.uz'),
  title: 'Belvest Tech — AI lending operations',
  description:
    'Belvest Tech is an AI-native software platform for murabaha and installment lending operations in Central Asia. Lenders stay in control of credit decisions.',
  icons: { icon: '/tech/favicon.png' },
  openGraph: { siteName: 'Belvest Tech', type: 'website' },
};

export default function TechLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;650;700;800&display=swap"
        />
      </head>
      <body>
        <LocaleProvider>
          <SiteShell>{children}</SiteShell>
        </LocaleProvider>
      </body>
    </html>
  );
}
