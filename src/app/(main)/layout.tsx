'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FileText, History, User } from 'lucide-react';

const navItems = [
  { name: 'Beranda', href: '/', icon: Home },
  { name: 'Klaim Polis', href: '/klaim', icon: FileText },
  { name: 'Transaksi', href: '/transaksi', icon: History },
  { name: 'Profil', href: '/profil', icon: User },
];

const MAIN_TABS = ['/', '/klaim', '/transaksi', '/profil'];

function MainLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showBottomNav = MAIN_TABS.includes(pathname);

  return (
    <div
      className={`min-h-screen flex flex-col bg-white ${
        showBottomNav ? 'pb-20 md:pb-12' : 'pb-0'
      }`}
    >
      {/* Top Navbar (Muncul hanya di Tablet & Desktop) */}
      <header className="hidden md:block bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/images/logo.svg"
              alt="Proteksi Online"
              className="w-8 h-8 object-contain"
            />
            <span className="font-bold text-lg text-[#9B156A]">
              SignalProtect.id
            </span>
          </Link>

          <nav className="flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#E91E63]'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="flex-1 w-full">{children}</main>

      {/* Bottom Navigation (Hanya muncul di 4 halaman utama saat layar HP) */}
      {showBottomNav && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-[0_-2px_10px_rgba(0,0,0,0.03)] z-40">
          <div className="grid grid-cols-4 h-[66px]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                    isActive
                      ? 'text-[#E91E63]'
                      : 'text-[#A0A0A0] hover:text-gray-600'
                  }`}
                >
                  <Icon
                    size={22}
                    className={isActive ? 'fill-[#FCE4EC]' : ''}
                    strokeWidth={isActive ? 2.2 : 1.8}
                  />
                  <span className="text-[11px] font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F7F7]">{children}</div>}>
      <MainLayoutContent>{children}</MainLayoutContent>
    </Suspense>
  );
}