'use client';

import React, { useState, Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ChevronDown, ChevronUp, ChevronRight } from 'lucide-react';
import { MOCK_POLICIES } from '@/lib/mockPolicies';
import { formatRupiah } from '@/lib/mockAccidentProducts';
import ProductInfoOverlay from '@/components/ProductInfoOverlay';

function DokumenPolisContent() {
  const params = useParams();
  const router = useRouter();

  const policy =
    MOCK_POLICIES.find((p) => p.id === params.id) || MOCK_POLICIES[0];

  const [activeTab, setActiveTab] = useState<'data' | 'manfaat' | 'klaim'>('data');
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    perluasan: false,
    tertanggung: false,
    kendaraan: false,
    perjalanan: false,
    ahliWaris: false,
  });
  const [showExclusions, setShowExclusions] = useState(false);

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getStatusDisplay = () => {
    if (policy.tab === 'diajukan') {
      return {
        text: 'Permohonan Asuransi',
        color: 'text-[#F5A623]',
      };
    }
    if (policy.status === 'Aktif') {
      return {
        text: 'Aktif',
        color: 'text-[#2E7D32]',
      };
    }
    return {
      text: policy.status,
      color: 'text-[#D32F2F]',
    };
  };

  const statusInfo = getStatusDisplay();
  const shortCategory = policy.category.replace('Asuransi ', '');

  return (
    <div className="min-h-dvh bg-[#F7F7F7] flex flex-col pb-24">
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

      <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 space-y-4">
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
              src={policy.providerLogo}
              alt={policy.productName}
              className="max-h-9 object-contain"
            />
          </div>
          <div>
            <h2 className="text-[15.5px] font-bold">{policy.productName}</h2>
            <p className="text-[12px] text-white/95 mt-0.5">
              Periode Perlindungan :{' '}
              <span className="font-bold">{policy.period}</span>
            </p>
          </div>
        </div>

        {/* 3 Tab Kapsul (Pill Tabs) */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { key: 'data', label: 'Data Polis' },
            { key: 'manfaat', label: 'Manfaat' },
            { key: 'klaim', label: 'Cara Klaim' },
          ].map((t) => {
            const isActive = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() =>
                  setActiveTab(t.key as 'data' | 'manfaat' | 'klaim')
                }
                className={`py-2.5 px-3 rounded-full text-[12.5px] font-semibold text-center transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#D81B60] text-white shadow-xs'
                    : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: DATA POLIS */}
        {activeTab === 'data' && (
          <div className="space-y-3">
            {/* Kartu Informasi Polis (Selalu Terbuka) */}
            <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
              <h3 className="text-[13.5px] font-bold text-gray-900 pb-3 border-b border-gray-100">
                Informasi Polis
              </h3>
              <div className="pt-3.5 space-y-2.5 text-[12.5px]">
                <Row label="Nama Produk" value={policy.productName} />
                <Row label="Kategori Asuransi" value={shortCategory} />
                <Row label="Jenis Pertanggungan" value={policy.coverageType} />
                <Row label="Periode Perlindungan" value={policy.period} />
                <Row label="Premi" value={formatRupiah(policy.price)} />
                {policy.tab !== 'diajukan' && (
                  <Row
                    label="Tanggal Berakhir Polis"
                    value={policy.validUntil}
                  />
                )}
                <div className="flex items-start justify-between gap-4">
                  <span className="text-gray-500">Status Polis</span>
                  <span className={`font-semibold ${statusInfo.color}`}>
                    {statusInfo.text}
                  </span>
                </div>
              </div>
            </div>

            {/* Accordion 1: Perluasan Jaminan Asuransi */}
            {policy.extensions && policy.extensions.length > 0 && (
              <AccordionCard
                title="Perluasan Jaminan Asuransi"
                isOpen={openSections.perluasan}
                onToggle={() => toggleSection('perluasan')}
              >
                <div className="space-y-2.5 text-[12.5px] text-gray-800">
                  {policy.extensions.map((ext, idx) => (
                    <p key={idx}>{ext}</p>
                  ))}
                </div>
              </AccordionCard>
            )}

            {/* Accordion 2: Data Pemegang Polis / Data Tertanggung */}
            <AccordionCard
              title={
                openSections.tertanggung
                  ? 'Data Tertanggung'
                  : 'Data Tertanggung'
              }
              isOpen={openSections.tertanggung}
              onToggle={() => toggleSection('tertanggung')}
            >
              <Row label="Nama Tertanggung" value={policy.insured.name} />
              <Row label="NIK" value={policy.insured.nik} />
              <Row label="Tanggal Lahir" value={policy.insured.birthDate} />
              <Row label="Nomor Telepon" value={policy.insured.phone} />
              <Row label="Email" value={policy.insured.email} />
              <Row label="Jenis Kelamin" value={policy.insured.gender} />
              <Row label="Alamat tempat tinggal" value={policy.insured.address} />
            </AccordionCard>

            {/* Accordion 3: Data Kendaraan */}
            {policy.vehicle && (
              <AccordionCard
                title="Data Kendaraan"
                isOpen={openSections.kendaraan}
                onToggle={() => toggleSection('kendaraan')}
              >
                <Row label="Jenis Kendaraan" value={policy.vehicle.type} />
                <Row label="Merk Kendaraan" value={policy.vehicle.brand} />
                <Row label="Model Kendaraan" value={policy.vehicle.series} />
                <Row label="Tipe Kendaraan" value={policy.vehicle.model} />
                <Row label="Tahun Kendaraan" value={policy.vehicle.year} />
                <Row label="Plat Nomor" value={policy.vehicle.plateNumber} />
                <Row label="Nomor Rangka" value={policy.vehicle.chassisNumber} />
                <Row label="Nomor Mesin" value={policy.vehicle.engineNumber} />
                <Row label="Jenis Penggunaan" value={policy.vehicle.usage} />
                <Row
                  label="Kondisi Kendaraan"
                  value={policy.vehicle.accessories}
                />
              </AccordionCard>
            )}

            {/* Accordion Periode Perjalanan (Jika Asuransi Perjalanan) */}
            {policy.trip && (
              <AccordionCard
                title="Periode Perjalanan"
                isOpen={openSections.perjalanan}
                onToggle={() => toggleSection('perjalanan')}
              >
                <Row label="Kota Keberangkatan" value={policy.trip.destination} />
                <Row label="Lama Perjalanan" value={policy.trip.duration} />
                <Row label="Dari Tanggal" value={policy.trip.startDate} />
                <Row label="Sampai Tanggal" value={policy.trip.endDate} />
              </AccordionCard>
            )}

            {/* Accordion Data Ahli Waris (Jika Ada) */}
            {policy.beneficiary && (
              <AccordionCard
                title="Data Ahli Waris"
                isOpen={openSections.ahliWaris}
                onToggle={() => toggleSection('ahliWaris')}
              >
                <Row label="Nama Ahli Waris" value={policy.beneficiary.name} />
                <Row
                  label="Hubungan dengan Tertanggung"
                  value={policy.beneficiary.relation}
                />
              </AccordionCard>
            )}
          </div>
        )}

        {/* TAB 2: MANFAAT */}
        {activeTab === 'manfaat' && (
          <div className="space-y-3">
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xs border border-gray-100">
              <div className="bg-[#D81B60] text-white px-4 py-2.5 text-[12.5px] font-semibold flex items-center justify-between">
                <span>Risiko yang dijamin</span>
                <span>Santunan</span>
              </div>
              <div className="divide-y divide-gray-100 px-4">
                {policy.benefits.map((b, idx) => (
                  <div
                    key={idx}
                    className="py-3 flex items-start justify-between gap-4 text-[12px]"
                  >
                    <span className="text-gray-700 leading-relaxed">
                      {b.risk}
                    </span>
                    <span className="font-bold text-gray-900 shrink-0">
                      {b.compensation}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
                type="button"
                onClick={() => setShowExclusions(true)}
                className="w-full bg-[#F5A623] hover:bg-[#E99A15] rounded-full px-5 py-4 flex items-center justify-between text-base font-medium text-white cursor-pointer transition-all duration-200"
                >
                <span>Pengecualian</span>
                <ChevronRight size={18} strokeWidth={2} />
            </button>
          </div>
        )}

        {/* TAB 3: CARA KLAIM */}
        {activeTab === 'klaim' && (
          <div className="space-y-3">
            <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
              <h3 className="text-[14px] font-bold text-gray-900 pb-3 border-b border-gray-100">
                Cara Klaim
              </h3>
              <div className="pt-4 space-y-3.5">
                {policy.claimSteps.map((stepText, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#FCEBF3] text-[#D81B60] text-[12px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-[13px] text-gray-800 leading-relaxed">
                      {stepText}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
              <h3 className="text-[14px] font-bold text-gray-900 pb-3 border-b border-gray-100">
                Ketentuan Klaim
              </h3>
              <div className="pt-3.5 space-y-3 text-[13px] text-gray-800 leading-relaxed">
                {policy.claimRules.map((rule, idx) => (
                  <p key={idx}>{rule}</p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tombol Unduh Dokumen Polis (Untuk Polis Aktif & Kedaluwarsa) */}
      {activeTab === 'data' && policy.tab !== 'diajukan' && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 z-30">
          <div className="max-w-3xl mx-auto">
            <button
              type="button"
              onClick={() =>
                alert(`Dokumen Polis ${policy.productName} berhasil diunduh!`)
              }
              className="w-full h-[46px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] transition cursor-pointer"
            >
              Unduh Dokumen Polis
            </button>
          </div>
        </div>
      )}

      {/* Full-Screen Overlay Pengecualian */}
      {showExclusions && (
        <ProductInfoOverlay
          product={{
            id: policy.id,
            name: policy.productName,
            provider: policy.provider,
            logo: policy.providerLogo,
            period: policy.period,
            maxPurchase: '1 Polis / akun',
            price: policy.price,
            benefits: policy.benefits,
            terms: [],
            exclusions: policy.exclusions,
            claimSteps: policy.claimSteps,
            claimRules: policy.claimRules,
          }}
          type="exclusions"
          onClose={() => setShowExclusions(false)}
        />
      )}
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

export default function DokumenPolisPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F7F7]" />}>
      <DokumenPolisContent />
    </Suspense>
  );
}