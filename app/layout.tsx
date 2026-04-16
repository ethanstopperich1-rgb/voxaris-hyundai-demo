import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

import type { Viewport } from 'next';

export const metadata: Metadata = {
  title: 'VIP Buyback Offer | Voxaris',
  description: 'Your vehicle is in demand. Speak with Anna, our AI appraisal specialist.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} dark h-full antialiased`}>
      <body className="min-h-full bg-[#0a0f1e] font-sans text-[#f8fafc]">
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
