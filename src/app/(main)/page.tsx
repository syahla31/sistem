'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Tag, Clock, Shield, Columns2 } from 'lucide-react';

const categories = [
  {
    title: 'Asuransi\nKendaraan',
    href: '/asuransi/kendaraan',
    image: '/images/kendaraan.png',
  },
  {
    title: 'Asuransi\nKecelakaan',
    href: '/asuransi/kecelakaan',
    image: '/images/kecelakaan.png',
  },
  {
    title: 'Asuransi\nPerjalanan',
    href: '/asuransi/perjalanan',
    image: '/images/perjalanan.png',
  },
];

const reasons = [
  {
    title: 'Transparan',
    desc: 'Bandingkan produk asuransi dari berbagai mitra terbaik kami',
    icon: Columns2,
  },
  {
    title: 'Harga Terjangkau',
    desc: 'Tersedia banyak pilihan asuransi sesuai dengan kebutuhan kamu',
    icon: Tag,
  },
  {
    title: 'Cepat dan Praktis',
    desc: 'Beli produk asuransi dengan cepat dan gak pake ribet',
    icon: Clock,
  },
  {
    title: 'Aman dan Terpercaya',
    desc: 'Semua mitra asuransi resmi dan diawasi oleh OJK',
    icon: Shield,
  },
];

const banners = [
  {
    title: 'Biar Mobil Aman, Kamu Pun Tenang',
    desc: 'Proteksi kendaraan kamu dari kejadian tak terduga setiap harinya',
    href: '/asuransi/kendaraan',
    image: '/images/mobil.png',
    bgClass: 'bg-gradient-to-r from-[#C81462] to-[#E11B6D]',
  },
  {
    title: 'Asuransi Kecelakaan Diri',
    desc: 'Dapatkan perlindungan finansial ketika terjadi risiko tidak terduga',
    href: '/asuransi/kecelakaan',
    image: '/images/Accident Insurance.png',
    bgClass: 'bg-gradient-to-r from-[#E69512] to-[#F5A623]',
  },
  {
    title: 'Asuransi mulai dari Rp 2.000',
    desc: 'Asuransi mudah dan ringan yang siap jaga kamu setiap hari....',
    href: '/asuransi/kecelakaan',
    image: '/images/insurance.png',
    bgClass: 'bg-gradient-to-r from-[#4E8BC4] to-[#65A3DC]',
  },
  {
    title: 'Siap Jalan? Jangan Lupa Proteksinya!',
    desc: 'Dari berangkat sampai pulang - Pastikan kamu terlindungi selama perjalanan',
    href: '/asuransi/perjalanan',
    image: '/images/Luggage.png',
    bgClass: 'bg-gradient-to-r from-[#6E074C] to-[#8C0E62]',
  },
];

const partners = [
  { name: 'ACA ASURANSI', file: '/images/aca.png' },
  { name: 'Asuransi Astra', file: '/images/astra.png' },
  { name: 'AXA', file: '/images/axa.png' },
  { name: 'Mega Insurance', file: '/images/mega.png' },
  { name: 'Oona Insurance', file: '/images/oona.png' },
  { name: 'CAR Life Insurance', file: '/images/ocar.png' },
  { name: 'Asuransi Sinarmas', file: '/images/sinarmas.png' },
  { name: 'Zurich Syariah', file: '/images/zurich.png' },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentBanner = banners[activeSlide];

  return (
    <div className="w-full bg-[#F7F7F7]">
      {/* 1. HEADER UNGU-MAGENTA + KARTU POLIS AKTIF */}
      <section
        className="w-full pt-8 pb-24 md:pt-10 md:pb-28 px-4 md:px-6 text-white rounded-b-[28px] md:rounded-none"
        style={{
          background:
            'linear-gradient(180deg, #830958 0%, #A80E5D 65%, #C41463 100%)',
        }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="max-w-[250px] md:max-w-md">
              <h1 className="text-[20px] md:text-2xl font-bold tracking-tight mb-1.5">
                Proteksi Online
              </h1>
              <p className="text-[12.5px] md:text-sm text-white/95 leading-[1.45]">
                Lagi cari asuransi yang aman dan terjangkau?
                <br className="hidden sm:inline" /> cari dan bandingkan di sini!
              </p>
            </div>

            <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 -mt-1">
              <img
                src="/images/logo.svg"
                alt="Logo Proteksi Online"
                className="w-full h-full object-contain drop-shadow-md"
              />
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-xs rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3">
            <div>
              <p className="text-[12px] font-medium text-white">Polis Aktif</p>
              <p className="text-[12px] italic text-white/85 mt-1">
                belum ada polis
              </p>
            </div>

            <Link
              href="/profil/polis"
              className="bg-[#F5A623] hover:bg-[#e59819] text-white text-[12px] font-semibold px-4 py-2.5 rounded-lg shadow-xs transition shrink-0"
            >
              Lihat Polis Saya
            </Link>
          </div>
        </div>
      </section>

      {/* 2. KARTU PUTIH MENGAMBANG: CEK PRODUK ASURANSI DISINI! */}
      <div className="max-w-5xl mx-auto px-4 md:px-6 -mt-16 md:-mt-20">
        <div className="bg-white rounded-2xl p-5 md:p-6 shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
          <h2 className="text-[13.5px] md:text-base font-bold text-gray-900 mb-4">
            Cek Produk Asuransi disini!
          </h2>

          <div className="grid grid-cols-3 gap-3 md:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                  <img
                    src={cat.image}
                    alt={cat.title.replace('\n', ' ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-[11.5px] md:text-xs font-medium text-gray-800 whitespace-pre-line leading-snug">
                  {cat.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* 3. KENAPA HARUS BELI ASURANSI DI PROTEKSI ONLINE? */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pt-7 pb-6">
        <h2 className="text-[14.5px] md:text-lg font-normal text-gray-900 mb-3.5">
          Kenapa harus beli asuransi di{' '}
          <span className="font-bold">Proteksi Online</span>?
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#FCEBF3] rounded-2xl p-4 flex flex-col justify-start"
              >
                <div className="text-[#D81B60] mb-2.5">
                  <Icon size={22} strokeWidth={2.2} />
                </div>
                <h3 className="text-[12.5px] md:text-sm font-bold text-gray-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-[11px] md:text-xs text-gray-700 leading-[1.4]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. SECTION LATAR KREM: BIAR TEPAT PILIH ASURANSI! */}
      <section className="w-full bg-[#F5EEDB] py-6 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-[15px] md:text-lg font-bold text-gray-900 mb-1">
            Biar Tepat Pilih Asuransi!
          </h2>
          <p className="text-[12.5px] md:text-sm text-gray-800 leading-snug mb-4">
            Bandingkan produk asuransi dengan mudah dan temukan yang paling pas
            buat kamu
          </p>

          {/* Card Banner Dinamis 4 Warna */}
          <div
            className={`relative overflow-hidden rounded-[16px] ${currentBanner.bgClass} px-5 py-5 md:p-7 text-white shadow-xs transition-all duration-300`}
          >
            <div className="relative z-10">
              <h3 className="text-[14.5px] sm:text-[16px] md:text-xl font-bold tracking-tight mb-2">
                {currentBanner.title}
              </h3>

              <p className="text-[11.5px] md:text-sm text-white/95 leading-[1.45] max-w-[63%] md:max-w-md mb-5">
                {currentBanner.desc}
              </p>

              <Link
                href={currentBanner.href}
                className="inline-block bg-white hover:bg-gray-100 text-gray-900 text-[12px] font-semibold px-4 py-2 rounded-[6px] shadow-xs transition"
              >
                Cek Disini
              </Link>
            </div>

            {/* Ilustrasi Kanan Bawah */}
            <div className="absolute bottom-0 right-0 w-[135px] h-[110px] md:w-48 md:h-36 pointer-events-none flex items-end justify-end">
              <img
                src={currentBanner.image}
                alt={currentBanner.title}
                className="w-full h-full object-contain object-right-bottom"
              />
            </div>
          </div>

          {/* Dots Pagination */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {banners.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                  activeSlide === idx ? 'bg-[#D81B60]' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. MITRA ASURANSI TERBAIK DAN TERPERCAYA */}
      <section className="w-full bg-white py-6 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-[14.5px] md:text-lg font-bold text-gray-900">
            Mitra Asuransi Terbaik dan Terpercaya
          </h2>
          <p className="text-[12px] md:text-sm text-gray-600 mt-0.5 mb-5">
            Produk asuransi terbaik dari mitra terbaik kami
          </p>

          <div className="grid grid-cols-3 md:grid-cols-4 gap-y-6 gap-x-4 items-center justify-items-center">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="w-full h-14 flex items-center justify-center px-2"
              >
                <img
                  src={partner.file}
                  alt={partner.name}
                  className="max-h-11 max-w-[105px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}