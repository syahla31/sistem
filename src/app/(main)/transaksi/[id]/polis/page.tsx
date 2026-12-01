'use client';

import React, { useState, Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import { INITIAL_TRANSACTIONS, formatRupiah } from '@/lib/mockTransactions';

function DetailPolisTransaksiContent() {
  const params = useParams();
  const router = useRouter();

  const foundTrx =
    INITIAL_TRANSACTIONS.find((t) => t.id === params.id) ||
    INITIAL_TRANSACTIONS[0];

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    perluasan: false,
    pemegang: false,
    kendaraan: false,
    perjalanan: false,
    ahliWaris: false,
  });

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const shortCategory = foundTrx.category.replace('Asuransi ', '');

  return (
    <div className="min-h-dvh bg-[#F7F7F7] flex flex-col pb-12">
      {/* Header Putih */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="p-1 -ml-1 text-gray-800 hover:opacity-75 cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-[16px] font-bold text-gray-900">Detail Polis</h1>
        </div>
      </header>

      <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 space-y-3">
        {/* Banner Produk Ungu-Magenta */}
        <div
          className="rounded-2xl p-4 text-white flex items-center gap-3.5 shadow-xs"
          style={{
            background:
              'linear-gradient(135deg, #830958 0%, #B81260 100%)',
          }}
        >
          <div className="bg-white rounded-xl p-2 w-16 h-12 flex items-center justify-center shrink-0">
            <img
              src={foundTrx.providerLogo}
              alt={foundTrx.productName}
              className="max-h-9 object-contain"
            />
          </div>
          <div>
            <h2 className="text-[15.5px] font-bold">{foundTrx.productName}</h2>
            <p className="text-[13.5px] font-medium text-white/95 mt-0.5">
              {formatRupiah(foundTrx.basePremium)}
            </p>
          </div>
        </div>

        {/* Kartu Informasi Pembelian (Selalu Terbuka) */}
        <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
          <h3 className="text-[13.5px] font-bold text-gray-900 pb-3 border-b border-gray-100">
            Informasi Pembelian
          </h3>
          <div className="pt-3.5 space-y-2.5 text-[12.5px]">
            <Row label="Nama Produk" value={foundTrx.productName} />
            <Row label="Kategori Asuransi" value={shortCategory} />
            {foundTrx.policyType && (
              <Row label="Jenis Pertanggungan" value={foundTrx.policyType} />
            )}
            <Row label="Periode Perlindungan" value={foundTrx.policyPeriod} />
            <Row label="Premi" value={formatRupiah(foundTrx.basePremium)} />
          </div>
        </div>

        {/* Accordion 1: Perluasan Jaminan Asuransi */}
        {foundTrx.category === 'Asuransi Kendaraan' && (
          <AccordionCard
            title="Perluasan Jaminan Asuransi"
            isOpen={openSections.perluasan}
            onToggle={() => toggleSection('perluasan')}
          >
            <div className="space-y-2 text-[12.5px] text-gray-800">
              <p>Terorisme</p>
              <p>Banjir termasuk angin topan</p>
              <p>Huru hara</p>
            </div>
          </AccordionCard>
        )}

        {/* Accordion 2: Data Pemegang Polis / Data Tertanggung */}
        <AccordionCard
          title={
            openSections.pemegang ? 'Data Tertanggung' : 'Data Pemegang Polis'
          }
          isOpen={openSections.pemegang}
          onToggle={() => toggleSection('pemegang')}
        >
          <Row label="Nama Tertanggung" value="Wahyu Nugraha" />
          <Row label="NIK" value="3272013265478965" />
          <Row label="Tanggal Lahir" value="01 Januari 1990" />
          <Row label="Nomor Telepon" value="081312365478" />
          <Row label="Email" value="wahyu@gmail.com" />
          <Row label="Jenis Kelamin" value="Laki-laki" />
          <Row
            label="Alamat tempat tinggal"
            value="Jl. Melati No.23 Senen, Jakarta Pusat 10410"
          />
        </AccordionCard>

        {/* Accordion 3: Data Kendaraan */}
        {foundTrx.category === 'Asuransi Kendaraan' && (
          <AccordionCard
            title="Data Kendaraan"
            isOpen={openSections.kendaraan}
            onToggle={() => toggleSection('kendaraan')}
          >
            <Row label="Jenis Kendaraan" value="SEDAN" />
            <Row label="Merk Kendaraan" value="TOYOTA" />
            <Row label="Model Kendaraan" value="COROLLA ALTIS" />
            <Row
              label="Tipe Kendaraan"
              value="ALL NEW KIJANG INNOVA 2.4 V A/T DIESEL"
            />
            <Row label="Tahun Kendaraan" value="2023" />
            <Row label="Plat Nomor" value="B 1234 XYZ" />
            <Row label="Nomor Rangka" value="MHFKT9F36P6012345" />
            <Row label="Nomor Mesin" value="2GD1234567" />
            <Row label="Warna Kendaraan" value="Hitam" />
            <Row label="Jenis Penggunaan" value="Pribadi" />
            <Row label="Kondisi Kendaraan" value="LCD, Velg, dll" />
          </AccordionCard>
        )}

        {/* Accordion Periode Perjalanan (Jika Asuransi Perjalanan) */}
        {foundTrx.category === 'Asuransi Perjalanan' && (
          <AccordionCard
            title="Periode Perjalanan"
            isOpen={openSections.perjalanan}
            onToggle={() => toggleSection('perjalanan')}
          >
            <Row label="Kota Keberangkatan" value="Jakarta" />
            <Row label="Lama Perjalanan" value={foundTrx.policyPeriod} />
            <Row label="Dari Tanggal" value="06 November 2026" />
            <Row label="Sampai Tanggal" value="10 November 2026" />
          </AccordionCard>
        )}

        {/* Accordion Data Ahli Waris (Jika Kecelakaan / Perjalanan) */}
        {foundTrx.category !== 'Asuransi Kendaraan' && (
          <AccordionCard
            title="Data Ahli Waris"
            isOpen={openSections.ahliWaris}
            onToggle={() => toggleSection('ahliWaris')}
          >
            <Row label="Nama Ahli Waris" value="Purnama" />
            <Row label="Hubungan dengan Tertanggung" value="Orang Tua" />
          </AccordionCard>
        )}
      </div>
    </div>
  );
}

function AccordionCard({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-2xs border border-gray-100 overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer"
      >
        <span className="text-[13.5px] font-bold text-gray-900">{title}</span>
        {isOpen ? (
          <ChevronUp size={18} className="text-gray-700" />
        ) : (
          <ChevronDown size={18} className="text-gray-700" />
        )}
      </button>
      {isOpen && (
        <div className="px-4 pb-4 pt-3 border-t border-gray-100 space-y-2.5 text-[12.5px]">
          {children}
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-gray-500 shrink-0">{label}</span>
      <span className="font-semibold text-gray-900 text-right">{value}</span>
    </div>
  );
}

export default function DetailPolisTransaksiPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F7F7]" />}>
      <DetailPolisTransaksiContent />
    </Suspense>
  );
}
