import { Anton, Inter, Martian_Mono } from 'next/font/google';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
});

const inter = Inter({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const martianMono = Martian_Mono({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-martian-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Fallow Row — Heirloom Seed House · Catalogue No. 14',
  description:
    'Open-pollinated heirloom seed house. Every variety grown in open soil, bench-tested for germination, and printed to paper.',
};

export default function FallowRowLayout({ children }) {
  return (
    <div className={`${anton.variable} ${inter.variable} ${martianMono.variable}`}>
      {children}
    </div>
  );
}
