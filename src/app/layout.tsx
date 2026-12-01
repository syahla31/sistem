import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SignalProtect.id - Asuransi Mobil & Perlindungan',
  description: 'Cari dan bandingkan asuransi aman dan terjangkau',
  icons: {
    icon: '/images/logo.svg', // Memakai logo perisai kamu sebagai ikon tab browser
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${jakarta.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}