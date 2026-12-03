import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './designs.css';

const roboto = localFont({
  src: './fonts/Roboto-Variable.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Audionix — Music Player',
  description:
    'Pemutar musik web berbasis YouTube Music dengan lirik sinkron, empat pilihan desain, dan hanya lagu versi audio (bukan video musik).',
  openGraph: {
    title: 'Audionix — Music Player',
    description:
      'Pemutar musik web berbasis YouTube Music dengan lirik sinkron, empat pilihan desain, dan hanya lagu versi audio (bukan video musik).',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Audionix — Music Player',
    description:
      'Pemutar musik web berbasis YouTube Music dengan lirik sinkron, empat pilihan desain, dan hanya lagu versi audio (bukan video musik).',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-design="neo-brutalism"
      className={`dark ${roboto.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-[var(--m3-bg)] text-[#1A1C20] dark:text-[#E6E8EE] selection:bg-[var(--m3-primary-soft)] selection:text-[var(--m3-primary)] transition-colors duration-200"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
