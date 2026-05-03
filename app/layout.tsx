import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/components/CartContext';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'JumiClone — Marketplace Africaine',
  description: 'La marketplace africaine de référence. Achetez en ligne : électronique, mode, maison, beauté et plus encore.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-[#F5F5F5] min-h-screen font-sans">
        <CartProvider>
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
