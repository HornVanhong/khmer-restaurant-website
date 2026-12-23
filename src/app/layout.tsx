import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  Kantumruy_Pro,
  Noto_Serif_Khmer,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { SiteProvider } from '@/context/site';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-en-display',
});

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-en-sans',
});

const khDisplay = Noto_Serif_Khmer({
  subsets: ['khmer'],
  weight: ['500', '600', '700'],
  variable: '--font-km-display',
});

const khSans = Kantumruy_Pro({
  subsets: ['khmer'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-km-sans',
});

export const metadata: Metadata = {
  title: 'Khmer Table — Sample Restaurant Experience',
  description: 'Modern Cambodian dining · Static UI preview',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${sans.variable} ${khDisplay.variable} ${khSans.variable}`}
      >
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
