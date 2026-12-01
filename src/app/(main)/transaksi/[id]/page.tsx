'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ChevronUp, ChevronDown } from 'lucide-react';
import {
  INITIAL_TRANSACTIONS,
  TransactionStatus,
  formatRupiah,
} from '@/lib/mockTransactions';

function formatNumberOnly(amount: number): string {
  return amount.toLocaleString('id-ID');
}

function DetailTransaksiContent() {
  const params = useParams();
  const router = useRouter();

  const foundTrx =
    INITIAL_TRANSACTIONS.find((t) => t.id === params.id) ||
    INITIAL_TRANSACTIONS[0];

  const [status, setStatus] = useState<TransactionStatus>(foundTrx.status);
  const [showQrisScreen, setShowQrisScreen] = useState(false);
  const [isTrxOpen, setIsTrxOpen] = useState(true);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [showCancelSuccess, setShowCancelSuccess] = useState(false);

  const handleConfirmCancel = () => {
    setShowCancelConfirm(false);
    setShowCancelSuccess(true);
    setStatus('dibatalkan');
  };

  /* ============================================================================
   * TAMPILAN FULL-SCREEN QRIS (SAAT KLIK "Lihat QRIS")
   * ========================================================================== */
  if (showQrisScreen) {
    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col">
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-md mx-auto px-4 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowQrisScreen(false)}
              aria-label="Kembali"
              className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-[16px] font-bold text-gray-900">QRIS</h1>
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
                {foundTrx.dueDate} WIB
              </p>
            </div>

            <div className="p-5 flex flex-col items-center text-center">
              <div className="w-full flex items-center justify-between mb-5">
                <div className="flex items-center gap-2 text-left">
                  <span className="font-black text-[18px] tracking-tighter text-gray-900 leading-none border-2 border-gray-900 px-1.5 py-0.5">
                    QRIS
                  </span>
                  <span className="text-[8.5px] font-semibold text-gray-700 leading-tight max-w-[115px]">
                    QR Code Standar
                    <br />
                    Pembayaran Nasional
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full bg-[#E53935] text-white flex items-center justify-center font-black text-[11px] italic">
                    G
                  </div>
                  <span className="text-[11px] font-extrabold text-[#1A3673] tracking-tight leading-none mt-0.5">
                    GPN
                  </span>
                </div>
              </div>

              <h2 className="text-[15.5px] font-bold text-gray-900 mb-5">
                SignalProtect.id
              </h2>

              <div className="w-56 h-56 p-2 flex items-center justify-center mb-6">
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
                  <path d="M1,10 h1 v2 h-1 z M4,11 h2 v1 h-2 z M9,11 h3 v2 h-3 z M14,11 h2 v1 h-2 z M18,11 h2 v2 h-2 z" />
                  <path d="M0,12 h3 v1 h-3 z M6,12 h2 v1 h-2 z M12,13 h2 v2 h-2 z M16,13 h1 v2 h-1 z" />
                  <path d="M8,14 h2 v2 h-2 z M11,14 h1 v3 h-1 z M14,14 h4 v4 h-4 z M15,15 v2 h2 v-2 z M19,14 h2 v3 h-2 z" />
                  <path d="M8,17 h2 v1 h-2 z M12,18 h2 v3 h-2 z M8,19 h3 v2 h-3 z M15,19 h2 v2 h-2 z M18,18 h3 v3 h-3 z" />
                </svg>
              </div>

              <p className="text-[12px] text-gray-500">Total Pembayaran</p>
              <p className="text-[19px] font-bold text-gray-900 mt-1">
                {formatRupiah(foundTrx.totalPayment)}
              </p>
            </div>
          </div>

          <div className="pt-6 pb-2">
            <button
              type="button"
              onClick={() => alert('QRIS berhasil diunduh!')}
              className="w-full h-[46px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] transition cursor-pointer"
            >
              Unduh QRIS
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ============================================================================
   * TAMPILAN DETAIL PEMBELIAN ASURANSI (SESUAI FIGMA)
   * ========================================================================== */
  const shortCategory = foundTrx.category.replace('Asuransi ', '');

  return (
    <div className="min-h-dvh bg-[#F7F7F7] flex flex-col">
      {/* Top Header Putih */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="p-1 -ml-1 text-gray-800 hover:opacity-75 cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-[16px] font-bold text-gray-900">
            Detail Pembelian Asuransi
          </h1>
        </div>
      </header>

      {/* Konten Utama */}
      <div className="flex-1 max-w-3xl w-full mx-auto px-4 md:px-6 py-4 space-y-3.5">
        {/* 1. Banner Status + Bayar dengan + Tombol Badge Lihat QRIS */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xs border border-gray-100">
          {status === 'belum_bayar' && (
            <div className="bg-[#F5A623] text-white px-4 py-3.5">
              <p className="text-[11.5px] text-white/95">
                Selesaikan Pembayaran Sebelum
              </p>
              <p className="text-[14px] font-bold mt-0.5">{foundTrx.dueDate}</p>
            </div>
          )}

          {status === 'berhasil' && (
            <div className="bg-[#2E7D32] text-white px-4 py-3.5">
              <p className="text-[14px] font-bold">Transaksi Berhasil</p>
            </div>
          )}

          {status === 'dibatalkan' && (
            <div className="bg-[#C62828] text-white px-4 py-3.5">
              <p className="text-[14px] font-bold">Transaksi Dibatalkan</p>
            </div>
          )}

          <div className="px-4 py-3.5 flex items-center justify-between gap-3">
            <div>
              <p className="text-[12.5px] font-bold text-gray-900">
                Bayar dengan
              </p>
              <p className="text-[12.5px] text-gray-700 mt-0.5">
                {foundTrx.paymentMethod}
              </p>
            </div>

            {status === 'belum_bayar' && (
              <button
                type="button"
                onClick={() => setShowQrisScreen(true)}
                className="bg-[#FCEBF3] hover:bg-[#f9dce9] text-[#D81B60] text-[11.5px] font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer"
              >
                Lihat QRIS
              </button>
            )}
          </div>
        </div>

        {/* 2. Kartu Gabungan: Produk + Informasi Pembelian + Informasi Pembayaran */}
        <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
          {/* Header Produk + Tombol Badge Lihat Detail */}
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-13 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center p-1.5 shrink-0">
                <img
                  src={foundTrx.providerLogo}
                  alt={foundTrx.productName}
                  className="max-h-7 max-w-full object-contain"
                />
              </div>
              <div>
                <h2 className="text-[14.5px] font-bold text-gray-900">
                  {foundTrx.productName}
                </h2>
                <p className="text-[12.5px] font-medium text-gray-800 mt-0.5">
                  {formatRupiah(foundTrx.basePremium)}
                </p>
              </div>
            </div>

            <Link
              href={`/transaksi/${foundTrx.id}/polis`}
              className="bg-[#FCEBF3] hover:bg-[#f9dce9] text-[#D81B60] text-[11.5px] font-semibold px-3 py-1.5 rounded-lg transition shrink-0"
            >
              Lihat Detail
            </Link>
          </div>

          {/* Sub-Bagian: Informasi Pembelian */}
          <div className="py-4 border-b border-gray-100">
            <h3 className="text-[13px] font-bold text-gray-900 mb-3">
              Informasi Pembelian
            </h3>
            <div className="space-y-2.5 text-[12.5px]">
              <div className="flex justify-between gap-4">
                <span className="text-gray-600">Nama Produk</span>
                <span className="font-semibold text-gray-900 text-right">
                  {foundTrx.productName}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-gray-600">Kategori Asuransi</span>
                <span className="font-semibold text-gray-900 text-right">
                  {shortCategory}
                </span>
              </div>
              {foundTrx.policyType && (
                <div className="flex justify-between gap-4">
                  <span className="text-gray-600">Jenis Pertanggungan</span>
                  <span className="font-semibold text-gray-900 text-right">
                    {foundTrx.policyType}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <span className="text-gray-600">Periode Perlindungan</span>
                <span className="font-semibold text-gray-900 text-right">
                  {foundTrx.policyPeriod}
                </span>
              </div>
            </div>
          </div>

          {/* Sub-Bagian: Informasi Pembayaran (Format Kolom Rp Sejajar) */}
          <div className="pt-4">
            <h3 className="text-[13px] font-bold text-gray-900 mb-3">
              Informasi Pembayaran
            </h3>
            <div className="space-y-2.5 text-[12.5px]">
              <div className="grid grid-cols-[1fr_auto_90px] items-center">
                <span className="text-gray-600">Total Premi</span>
                <span className="text-gray-400">Rp</span>
                <span className="font-semibold text-gray-900 text-right">
                  {formatNumberOnly(foundTrx.basePremium)}
                </span>
              </div>

              <div className="grid grid-cols-[1fr_auto_90px] items-center pb-3 border-b border-gray-100">
                <span className="text-gray-600">Biaya Platform</span>
                <span className="text-gray-400">Rp</span>
                <span className="font-semibold text-gray-900 text-right">
                  {formatNumberOnly(foundTrx.platformFee)}
                </span>
              </div>

              <div className="grid grid-cols-[1fr_auto_90px] items-center pt-1 text-[13.5px]">
                <span className="font-bold text-[#F5A623]">
                  Total Pembayaran
                </span>
                <span className="text-gray-400 text-[12.5px]">Rp</span>
                <span className="font-bold text-[#F5A623] text-right">
                  {formatNumberOnly(foundTrx.totalPayment)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Informasi Transaksi (Accordion) */}
        <div className="bg-white rounded-2xl shadow-2xs border border-gray-100 overflow-hidden">
          <button
            type="button"
            onClick={() => setIsTrxOpen((prev) => !prev)}
            className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer"
          >
            <h3 className="text-[13px] font-bold text-gray-900">
              Informasi Transaksi
            </h3>
            {isTrxOpen ? (
              <ChevronUp size={18} className="text-gray-700" />
            ) : (
              <ChevronDown size={18} className="text-gray-700" />
            )}
          </button>

          {isTrxOpen && (
            <div className="px-4 pb-4 space-y-2.5 text-[12.5px]">
              <div className="flex justify-between gap-4">
                <span className="text-gray-600">Nomor Transaksi</span>
                <span className="font-semibold text-gray-900">
                  {foundTrx.transactionNumber}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-gray-600">Waktu Transaksi</span>
                <span className="font-semibold text-gray-900">
                  {foundTrx.transactionTime}
                </span>
              </div>
              {status === 'berhasil' && (
                <div className="flex justify-between gap-4">
                  <span className="text-gray-600">Waktu Pembayaran</span>
                  <span className="font-semibold text-gray-900">
                    {foundTrx.paymentTime || '10/10/2025 15:00'}
                  </span>
                </div>
              )}
              {status === 'dibatalkan' && (
                <div className="flex justify-between gap-4">
                  <span className="text-gray-600">Waktu Pembatalan</span>
                  <span className="font-semibold text-gray-900">
                    {foundTrx.cancelTime || '10/10/2025 15:00'}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 4. Tombol Aksi Bawah (Sesuai Figma) */}
        {status === 'belum_bayar' && (
          <div className="pt-4 pb-6">
            <button
              type="button"
              onClick={() => setShowCancelConfirm(true)}
              className="w-full bg-white hover:bg-[#FFF5F5] border border-[#D32F2F] text-[#D32F2F] font-semibold text-[14px] h-[46px] rounded-xl transition cursor-pointer"
            >
              Batalkan Pesanan
            </button>
          </div>
        )}

        {status === 'berhasil' && (
          <div className="pt-4 pb-6">
            <Link
              href={`/transaksi/${foundTrx.id}/polis`}
              className="w-full bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] h-[46px] rounded-xl flex items-center justify-center transition"
            >
              Lihat Status Polis
            </Link>
          </div>
        )}
      </div>

      {/* MODAL KONFIRMASI BATALKAN PESANAN */}
      {showCancelConfirm && (
        <div className="fixed inset-0 bg-black/55 z-50 flex items-center justify-center px-5">
          <div className="w-full max-w-[330px] bg-white rounded-2xl p-6 flex flex-col items-center text-center shadow-xl">
            <img
              src="/images/notif-question.svg"
              alt="Batalkan Transaksi"
              className="w-[74px] h-[74px] object-contain mb-4"
            />
            <h3 className="text-[15px] font-bold text-gray-900 mb-1.5">
              Batalkan Transaksi
            </h3>
            <p className="text-[12.5px] text-gray-500 leading-relaxed mb-6">
              Anda yakin ingin membatalkan transaksi asuransi ini?
            </p>

            <div className="w-full grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setShowCancelConfirm(false)}
                className="w-full h-[42px] bg-[#FFF3DF] hover:bg-[#ffe8c2] text-[#F5A623] font-semibold text-[13px] rounded-lg transition cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="w-full h-[42px] bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[13px] rounded-lg transition cursor-pointer"
              >
                Ya, Batalkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL SUKSES PEMBATALAN */}
      {showCancelSuccess && (
        <div className="fixed inset-0 bg-black/55 z-50 flex items-center justify-center px-5">
          <div className="w-full max-w-[320px] bg-white rounded-2xl p-6 flex flex-col items-center text-center shadow-xl">
            <img
              src="/images/notif-success.svg"
              alt="Pembatalan Berhasil"
              className="w-[74px] h-[74px] object-contain mb-4"
            />
            <h3 className="text-[15px] font-bold text-gray-900 mb-1">
              Pembatalan Berhasil
            </h3>
            <p className="text-[12.5px] text-gray-500 mb-6">
              Transaksi asuransi berhasil dibatalkan
            </p>
            <button
              type="button"
              onClick={() => setShowCancelSuccess(false)}
              className="w-full h-[42px] bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[13px] rounded-lg transition cursor-pointer"
            >
              Selesai
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DetailTransaksiPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F7F7]" />}>
      <DetailTransaksiContent />
    </Suspense>
  );
}