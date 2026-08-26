import type { Metadata, Viewport } from 'next';
import { Montserrat, Open_Sans, Roboto, Rubik } from 'next/font/google';
import './globals.css';

const siteUrl = process.env.GITHUB_PAGES === 'true'
  ? 'https://vanyapr.github.io/vse-dlya-vsego-60'
  : 'https://vse-dlya-vsego-60.dewy-lamb-0423.chatgpt.site';

const roboto = Roboto({
  variable: '--font-roboto-chaos',
  subsets: ['latin', 'cyrillic'],
  weight: ['100', '300', '400', '700', '900'],
  display: 'block',
});

const montserrat = Montserrat({
  variable: '--font-montserrat-chaos',
  subsets: ['latin', 'cyrillic'],
  weight: ['100', '300', '400', '700', '900'],
  display: 'block',
});

const openSans = Open_Sans({
  variable: '--font-open-sans-chaos',
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '700', '800'],
  display: 'block',
});

const rubik = Rubik({
  variable: '--font-rubik-chaos',
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '700', '900'],
  display: 'block',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Всё для всего — 60 вредных советов в действии',
  description: 'Интерактивный антимагазин, который демонстрирует все 60 приёмов плохого веб-дизайна.',
  openGraph: {
    title: 'Всё для всего — 60 вредных советов в действии',
    description: 'Интерактивный антимагазин, который демонстрирует все 60 приёмов плохого веб-дизайна.',
    images: [{ url: `${siteUrl}/og.png`, width: 1731, height: 909, alt: 'Всё для всего — 60 вредных советов в действии' }],
    type: 'website',
    locale: 'ru_RU',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Всё для всего — 60 вредных советов в действии',
    description: 'Интерактивный антимагазин с шестью десятками вредных UX-решений.',
    images: [`${siteUrl}/og.png`],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className={`${roboto.variable} ${montserrat.variable} ${openSans.variable} ${rubik.variable}`}>{children}</body>
    </html>
  );
}
