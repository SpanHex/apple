import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'APPLE — The Art of Technology',
  description:
    'An independent, non-commercial scroll-driven digital exhibition celebrating Apple hardware, materials, software, and industrial design.',
  authors: [{ name: 'Independent Fan Exhibition' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F5F5F7',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased selection:bg-[#1D1D1F] selection:text-white">
        {children}
      </body>
    </html>
  );
}
