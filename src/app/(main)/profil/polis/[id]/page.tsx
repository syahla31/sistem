'use client';

import React, { useState, Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Copy,
  Check,
  X,
} from 'lucide-react';
import { MOCK_POLICIES } from '@/lib/mockPolicies';
import { formatRupiah } from '@/lib/mockAccidentProducts';

function DetailPolisStatusContent() {
  const params = useParams();
  const router = useRouter();

  const policy =
    MOCK_POLICIES.find((p) => p.id === params.id) || MOCK_POLICIES[0];

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    transaksi: true,
    perluasan: false,
    tertanggung: false,
    kendaraan: false,
    perjalanan: false,
    ahliWaris: false,
  });

  const [showFullPolisModal, setShowFullPolisModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('QRIS');
  const [showPaymentSheet, setShowPaymentSheet] = useState(false);
  const [showPaymentPage, setShowPaymentPage] = useState(false);
  const [copiedVa, setCopiedVa] = useState(false);
  const [showClaimConfirmModal, setShowClaimConfirmModal] = useState(false);

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case 'Aktif':
        return 'text-[#2E7D32]';
      case 'Menunggu pembayaran':
        return 'text-[#F5A623]';
      case 'Dalam Review':
        return 'text-[#1976D2]';
      default:
        return 'text-[#D32F2F]';
    }
  };

  const handleCopyVa = () => {
    navigator.clipboard?.writeText('4958321312783592');
    setCopiedVa(true);
    setTimeout(() => setCopiedVa(false), 2000);
  };

  if (showPaymentPage) {
    const isQris = paymentMethod === 'QRIS';
    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col">
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-md mx-auto px-4 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowPaymentPage(false)}
              className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-[16px] font-bold text-gray-900">
              {isQris ? 'QRIS' : 'Transfer Bank'}
            </h1>
          </div>
        </header>

        <div className="flex-1 max-w-md w-full mx-auto px-4 py-5 flex flex-col justify-between">
          <div className="bg-white rounded-2xl overflow-hidden shadow-xs border border-gray-100">
            <div
              className="text-white text-center py-3.5 px-4"
              style={{
                background:
                  'linear-gradient(180deg, #C81462 0%, #E11B6D 100%)',
              }}
            >
              <p className="text-[11.5px] text-white/95">
                Selesaikan Pembayaran Sebelum
              </p>
              <p className="text-[14px] font-bold mt-1">
                10 November 2026 – 17:00 WIB
              </p>
            </div>

            {isQris ? (
              <div className="p-5 flex flex-col items-center text-center">
                <div className="w-full flex items-center justify-between mb-5">
                  <span className="font-black text-[18px] tracking-tighter text-gray-900 border-2 border-gray-900 px-1.5 py-0.5 leading-none">
                    QRIS
                  </span>
                  <span className="text-[11px] font-extrabold text-[#1A3673]">
                    GPN
                  </span>
                </div>

                <h2 className="text-[15.5px] font-bold text-gray-900 mb-5">
                  SignalProtect.id
                </h2>

                <div className="w-52 h-52 border-2 border-gray-200 rounded-xl p-3 flex items-center justify-center mb-5">
                  <svg
                    viewBox="0 0 21 21"
                    className="w-full h-full fill-gray-900"
                    shapeRendering="crispEdges"
                  >
                    <path d="M0,0 h7 v7 h-7 z M1,1 v5 h5 v-5 z M2,2 h3 v3 h-3 z" />
                    <path d="M14,0 h7 v7 h-7 z M15,1 v5 h5 v-5 z M16,2 h3 v3 h-3 z" />
                    <path d="M0,14 h7 v7 h-7 z M1,15 v5 h5 v-5 z M2,16 h3 v3 h-3 z" />
                    <path d="M8,0 h2 v1 h-2 z M11,0 h1 v3 h-1 z M8,2 h1 v2 h-1 z M10,3 h2 v2 h-2 z M8,6 h1 v1 h-1 z M10,6 h1 v1 h-1 z M12,6 h1 v1 h-1 z" />
                    <path d="M0,8 h2 v1 h-2 z M3,8 h3 v2 h-3 z M7,8 h2 v3 h-2 z M10,8 h2 v1 h-2 z M13,8 h2 v2 h-2 z M16,8 h2 v1 h-2 z M19,8 h2 v2 h-2 z" />
                    <path d="M8,14 h2 v2 h-2 z M11,14 h1 v3 h-1 z M14,14 h4 v4 h-4 z M15,15 v2 h2 v-2 z M19,14 h2 v3 h-2 z" />
                  </svg>
                </div>

                <p className="text-[12px] text-gray-500">Total Pembayaran</p>
                <p className="text-[19px] font-bold text-gray-900 mt-1">
                  {formatRupiah(policy.price)}
                </p>
              </div>
            ) : (
              <div className="px-5 py-6">
                <div className="flex flex-col items-center text-center pb-5 border-b border-gray-100">
                  <p className="text-[12.5px] font-medium text-gray-800 mb-2">
                    Nomor Virtual Account
                  </p>
                  <p className="text-[18px] font-bold text-gray-900 tracking-wide mb-3">
                    4958321312783592
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyVa}
                    className="inline-flex items-center gap-1.5 bg-[#FCEBF3] text-[#D81B60] text-[12px] font-semibold px-3.5 py-1.5 rounded-lg cursor-pointer"
                  >
                    {copiedVa ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedVa ? 'Tersalin' : 'Salin'}</span>
                  </button>
                </div>

                <div className="py-4 border-b border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="text-[12px] text-gray-600">Transfer Bank</p>
                    <p className="text-[15.5px] font-bold text-gray-900 mt-1">
                      {paymentMethod}
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <p className="text-[12px] text-gray-600">Total Tagihan</p>
                  <p className="text-[17.5px] font-bold text-gray-900 mt-1">
                    {formatRupiah(policy.price)}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-6 pb-2">
            {isQris && (
              <button
                type="button"
                onClick={() => alert('QRIS berhasil diunduh!')}
                className="w-full h-[46px] rounded-xl bg-white border border-[#F5A623] text-[#F5A623] font-semibold text-[14px] cursor-pointer"
              >
                Unduh QRIS
              </button>
            )}
            <button
              type="button"
              onClick={() => router.push('/transaksi')}
              className="w-full h-[46px] rounded-xl bg-[#F5A623] text-white font-semibold text-[14px] cursor-pointer"
            >
              Lihat Transaksi Saya
            </button>
          </div>
        </div>
      </div>
    );
  }

  const transactionData = policy.transaction || {
    number: '3847652736MJGYW',
    totalPayment: policy.price,
    method: 'QRIS',
    transactionTime: '10/10/2025 17:00',
    paymentTime: '10/10/2025 19:00',
  };

  return (
    <div className="min-h-dvh bg-[#F7F7F7] flex flex-col justify-between pb-8">
      <div>
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-[16px] font-bold text-gray-900">Detail</h1>
          </div>
        </header>

        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 space-y-3">
          {/* Kartu Informasi Polis Utama (Sesuai Figma image_36a840.png) */}
          <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
            <div className="flex items-center gap-3.5 pb-3.5">
              <div className="w-14 h-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center p-1.5 shrink-0">
                <img
                  src={policy.providerLogo}
                  alt={policy.provider}
                  className="max-h-8 max-w-full object-contain"
                />
              </div>
              <div>
                <h2 className="text-[15px] font-bold text-gray-900">
                  {policy.productName}
                </h2>
                <p
                  className={`text-[12px] font-semibold mt-0.5 ${getStatusBadgeStyle(
                    policy.status
                  )}`}
                >
                  {policy.status}
                </p>
              </div>
            </div>

            <h3 className="text-[13px] font-bold text-gray-900 mb-2.5">
              Informasi Polis
            </h3>
            <div className="space-y-2.5 text-[12.5px]">
              <Row label="Nama Produk" value={policy.productName} />
              <Row
                label="Kategori Asuransi"
                value={policy.category.replace('Asuransi ', '')}
              />
              <Row
                label="Jenis Pertanggungan"
                value={policy.coverageType || 'TLO (Total Lost Only)'}
              />
              <Row label="Premi" value={formatRupiah(policy.price)} />
              <Row label="Periode Perlindungan" value={policy.period} />
              <Row label="Berlaku Sampai" value={policy.validUntil} />
            </div>

            <div className="mt-4 pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => setShowFullPolisModal(true)}
                className="px-5 h-[36px] rounded-lg bg-[#FCEBF3] hover:bg-[#f9dce9] text-[#D81B60] font-semibold text-[12px] inline-flex items-center gap-1 transition cursor-pointer"
              >
                <span>Lihat Detail Polis</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Kartu Informasi Transaksi */}
          <AccordionCard
            title="Informasi Transaksi"
            isOpen={openSections.transaksi}
            onToggle={() => toggleSection('transaksi')}
          >
            <Row label="Nomor Transaksi" value={transactionData.number} />
            <Row
              label="Total Pembayaran"
              value={formatRupiah(transactionData.totalPayment)}
            />
            <Row label="Metode Pembayaran" value={transactionData.method} />
            <Row
              label="Waktu Transaksi"
              value={transactionData.transactionTime}
            />
            <Row
              label="Waktu Pembayaran"
              value={transactionData.paymentTime}
            />
          </AccordionCard>
        </div>
      </div>

      {/* Tombol Aksi Bawah */}
      <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-6">
        {policy.status === 'Aktif' && (
          <button
            type="button"
            onClick={() => setShowClaimConfirmModal(true)}
            className="w-full h-[48px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14.5px] flex items-center justify-center transition cursor-pointer"
          >
            Klaim
          </button>
        )}

        {policy.status.toLowerCase() === 'menunggu pembayaran' && (
          <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100 space-y-3.5">
            <button
              type="button"
              onClick={() => setShowPaymentSheet(true)}
              className="w-full bg-[#FCEBF3] rounded-xl px-4 py-3 flex items-center justify-between text-left cursor-pointer"
            >
              <div>
                <p className="text-[12px] font-bold text-gray-900">
                  Bayar dengan
                </p>
                <p className="text-[12px] text-gray-700 mt-0.5">
                  {paymentMethod}
                </p>
              </div>
              <span className="w-8 h-8 rounded-lg bg-[#D81B60] text-white flex items-center justify-center">
                <ChevronRight size={18} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowPaymentPage(true)}
              className="w-full h-[46px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] transition cursor-pointer"
            >
              Bayar Sekarang
            </button>
          </div>
        )}
      </div>

      {/* Modal Detail Polis Lengkap (Tertanggung, Kendaraan/Perjalanan, Ahli Waris) */}
      {showFullPolisModal && (
        <div className="fixed inset-0 bg-black/55 z-50 flex items-end md:items-center justify-center">
          <div className="w-full max-w-2xl max-h-[88dvh] overflow-y-auto bg-[#F7F7F7] rounded-t-3xl md:rounded-2xl p-4 md:p-5 space-y-3">
            <div className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 border border-gray-100 sticky top-0 z-10">
              <h3 className="text-[15px] font-bold text-gray-900">
                Rincian Data Polis
              </h3>
              <button
                type="button"
                onClick={() => setShowFullPolisModal(false)}
                className="p-1 text-gray-700 hover:text-gray-900 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {policy.insured && (
              <div className="bg-white rounded-2xl p-4 border border-gray-100 space-y-2 text-[12.5px]">
                <h4 className="font-bold text-gray-900 mb-2">
                  Data Tertanggung
                </h4>
                <Row label="Nama Tertanggung" value={policy.insured.name} />
                <Row label="NIK e-KTP" value={policy.insured.nik} />
                <Row label="Nomor Telepon" value={policy.insured.phone} />
                <Row label="Email" value={policy.insured.email} />
                <Row label="Tanggal Lahir" value={policy.insured.birthDate} />
                <Row label="Jenis Kelamin" value={policy.insured.gender} />
                <Row label="Alamat tempat tinggal" value={policy.insured.address} />
              </div>
            )}

            {policy.vehicle && (
              <div className="bg-white rounded-2xl p-4 border border-gray-100 space-y-2 text-[12.5px]">
                <h4 className="font-bold text-gray-900 mb-2">Data Kendaraan</h4>
                <Row label="Jenis Kendaraan" value={policy.vehicle.type} />
                <Row label="Merk Kendaraan" value={policy.vehicle.brand} />
                <Row label="Model Kendaraan" value={policy.vehicle.series} />
                <Row label="Tipe Kendaraan" value={policy.vehicle.model} />
                <Row label="Tahun Kendaraan" value={policy.vehicle.year} />
                <Row label="Plat Nomor" value={policy.vehicle.plateNumber} />
                <Row label="Nomor Rangka" value={policy.vehicle.chassisNumber} />
                <Row label="Nomor Mesin" value={policy.vehicle.engineNumber} />
              </div>
            )}

            {policy.beneficiary && (
              <div className="bg-white rounded-2xl p-4 border border-gray-100 space-y-2 text-[12.5px]">
                <h4 className="font-bold text-gray-900 mb-2">
                  Data Ahli Waris
                </h4>
                <Row label="Nama Ahli Waris" value={policy.beneficiary.name} />
                <Row
                  label="Hubungan dengan Tertanggung"
                  value={policy.beneficiary.relation}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Sheet Pilih Metode Pembayaran */}
      {showPaymentSheet && (
        <div className="fixed inset-0 bg-black/55 z-50 flex items-end md:items-center justify-center">
          <div className="w-full max-w-md bg-white rounded-t-3xl md:rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-gray-900">
                Pilih Metode Pembayaran
              </h3>
              <button
                type="button"
                onClick={() => setShowPaymentSheet(false)}
                className="p-1 text-gray-700 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-2.5">
              {['QRIS', 'BCA', 'BNI', 'BRI', 'MANDIRI'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setPaymentMethod(m);
                    setShowPaymentSheet(false);
                  }}
                  className={`w-full px-4 py-3 rounded-xl border text-left text-[13.5px] font-semibold flex items-center justify-between cursor-pointer ${
                    paymentMethod === m
                      ? 'border-[#D81B60] bg-[#FCEBF3] text-[#D81B60]'
                      : 'border-gray-200 text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  <span>{m}</span>
                  {paymentMethod === m && <Check size={16} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Dialog Konfirmasi Klaim Asuransi */}
      {showClaimConfirmModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-5">
          <div className="w-full max-w-[330px] bg-white rounded-3xl p-6 text-center shadow-xl">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-[3px] border-[#D81B60] flex items-center justify-center">
              <span className="text-[28px] font-bold text-[#F5A623] leading-none">
                ?
              </span>
            </div>

            <h3 className="text-[16.5px] font-bold text-gray-900 mb-2">
              Klaim Asuransi
            </h3>

            <p className="text-[13px] text-gray-700 leading-relaxed mb-6">
              Anda yakin ingin mengajukan klaim untuk asuransi ini ?
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setShowClaimConfirmModal(false)}
                className="h-[42px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[13.5px] transition cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => router.push(`/klaim?policyId=${policy.id}`)}
                className="h-[42px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[13.5px] transition cursor-pointer"
              >
                Ajukan Klaim
              </button>
            </div>
          </div>
        </div>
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
        <div className="px-4 pb-4 pt-2 border-t border-gray-100 space-y-2.5 text-[12.5px]">
          {children}
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-gray-600 shrink-0">{label}</span>
      <span className="font-semibold text-gray-900 text-right">{value}</span>
    </div>
  );
}

export default function DetailPolisStatusPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F7F7]" />}>
      <DetailPolisStatusContent />
    </Suspense>
  );
}