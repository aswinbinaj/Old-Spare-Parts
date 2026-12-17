import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import '@/styles/globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MiniCart } from '@/components/cart/MiniCart';
import { VehicleSelectorModal } from '@/components/shared/VehicleSelectorModal';

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Eluvathingal Spare Parts | Premium & Replacement Automotive Components',
  description:
    'High-specification automotive spare parts, performance braking, suspension, and engine components with guaranteed vehicle fitment.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 font-sans">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <MiniCart />
        <VehicleSelectorModal />
      </body>
    </html>
  );
}
