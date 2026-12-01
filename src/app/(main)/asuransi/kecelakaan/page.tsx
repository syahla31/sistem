'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  X,
} from 'lucide-react';
import { ACCIDENT_PRODUCTS, formatRupiah } from '@/lib/mockAccidentProducts';
import ProductInfoOverlay, {
  InfoSheetType,
} from '@/components/ProductInfoOverlay';

export default function CariAsuransiKecelakaanPage() {
  const router = useRouter();
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isComparing, setIsComparing] = useState(false);
  const [activeCompareId, setActiveCompareId] = useState<string>('');
  const [activeInfoSheet, setActiveInfoSheet] = useState<InfoSheetType | null>(
    null
  );

  const toggleExpand = (id: string) => {
    setExpandedCardId((prev) => (prev === id ? null : id));
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const handleOpenCompare = () => {
    if (compareIds.length < 2) return;
    setActiveCompareId(compareIds[0]);
    setIsComparing(true);
  };

  const handleRemoveFromCompare = (id: string) => {
    const nextIds = compareIds.filter((item) => item !== id);
    setCompareIds(nextIds);
    if (nextIds.length < 2) {
      setIsComparing(false);
    } else if (activeCompareId === id) {
      setActiveCompareId(nextIds[0]);
    }
  };

  const comparedProducts = ACCIDENT_PRODUCTS.filter((p) =>
    compareIds.includes(p.id)
  );
  const selectedProduct =
    comparedProducts.find((p) => p.id === activeCompareId) ||
    comparedProducts[0];

  /* ============================================================================
   * TAMPILAN FULL-SCREEN: PERBANDINGAN PRODUK ASURANSI
   * ========================================================================== */
  if (isComparing && selectedProduct) {
    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col pb-24">
        {/* Header Putih */}
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsComparing(false)}
              className="p-1 -ml-1 text-gray-800 hover:opacity-75 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-[16px] font-bold text-gray-900">
              Perbandingan Produk Asuransi
            </h1>
          </div>

          {/* Baris Kartu Tab Produk di Bagian Atas */}
          <div className="bg-white px-4 md:px-6 pt-3 pb-4 border-b border-gray-100">
            <div className="max-w-3xl mx-auto grid grid-cols-3 gap-2.5">
              {comparedProducts.map((prod) => {
                const isSelected = prod.id === selectedProduct.id;
                return (
                  <div
                    key={prod.id}
                    onClick={() => setActiveCompareId(prod.id)}
                    className={`relative rounded-xl p-3 text-center transition-all cursor-pointer border ${
                      isSelected
                        ? 'border-[#D81B60] bg-[#FCEBF3]/70 shadow-2xs'
                        : 'border-gray-100 bg-gray-50/70 hover:bg-gray-100/70'
                    }`}
                  >
                    {/* Tombol X Pink Kecil di Pojok Kanan Atas */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveFromCompare(prod.id);
                      }}
                      aria-label={`Hapus ${prod.name}`}
                      className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#F8BBD0] hover:bg-[#F48FB1] text-[#D81B60] flex items-center justify-center shadow-2xs cursor-pointer"
                    >
                      <X size={11} strokeWidth={3} />
                    </button>

                    <div className="h-7 flex items-center justify-center mb-1.5">
                      <img
                        src={prod.logo}
                        alt={prod.provider}
                        className="max-h-6 max-w-[75px] object-contain"
                      />
                    </div>
                    <p className="text-[11px] text-gray-600 truncate">
                      {prod.name}
                    </p>
                    <p className="text-[12px] font-bold text-gray-900 mt-0.5">
                      {formatRupiah(prod.price)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </header>

        {/* Konten Detail Produk yang Sedang Aktif Dipilih */}
        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 space-y-3.5">
          {/* 2 Kotak Info: Periode Perlindungan & Maksimal Pembelian */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-3.5 border border-gray-100 shadow-2xs">
              <p className="text-[11px] text-gray-400">Periode Perlindungan</p>
              <p className="text-[13px] font-bold text-gray-900 mt-1">
                {selectedProduct.period}
              </p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-gray-100 shadow-2xs">
              <p className="text-[11px] text-gray-400">Maksimal Pembelian</p>
              <p className="text-[13px] font-bold text-gray-900 mt-1">
                {selectedProduct.maxPurchase}
              </p>
            </div>
          </div>

          {/* Tabel Risiko yang Dijamin & Santunan */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xs border border-gray-100">
            <div className="bg-[#D81B60] text-white px-4 py-2.5 text-[12.5px] font-semibold flex items-center justify-between">
              <span>Risiko yang dijamin</span>
              <span>Santunan</span>
            </div>
            <div className="divide-y divide-gray-100 px-4">
              {selectedProduct.benefits.map((b, idx) => (
                <div
                  key={idx}
                  className="py-3 flex items-start justify-between gap-4 text-[12px]"
                >
                  <span className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {b.risk}
                  </span>
                  <span className="font-bold text-gray-900 shrink-0">
                    {b.compensation}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Menu Info Tambahan (S&K, Pengecualian, Cara Klaim) */}
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => setActiveInfoSheet('terms')}
              className="w-full bg-white rounded-xl px-4 py-3.5 border border-gray-100 shadow-2xs flex items-center justify-between text-[13px] font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer"
            >
              <span>Syarat dan Ketentuan</span>
              <ChevronRight size={18} className="text-gray-400" />
            </button>

            <button
              type="button"
              onClick={() => setActiveInfoSheet('exclusions')}
              className="w-full bg-white rounded-xl px-4 py-3.5 border border-gray-100 shadow-2xs flex items-center justify-between text-[13px] font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer"
            >
              <span>Pengecualian</span>
              <ChevronRight size={18} className="text-gray-400" />
            </button>

            <button
              type="button"
              onClick={() => setActiveInfoSheet('claim')}
              className="w-full bg-white rounded-xl px-4 py-3.5 border border-gray-100 shadow-2xs flex items-center justify-between text-[13px] font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer"
            >
              <span>Cara Klaim</span>
              <ChevronRight size={18} className="text-gray-400" />
            </button>
          </div>
        </div>

        {/* Tombol Kuning Bawah: Beli Asuransi Ini */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 z-30">
          <div className="max-w-3xl mx-auto">
            <Link
              href={`/asuransi/kecelakaan/${selectedProduct.id}/beli`}
              className="w-full h-[46px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] flex items-center justify-center transition"
            >
              Beli Asuransi Ini
            </Link>
          </div>
        </div>

        {/* Full-Screen Overlay S&K / Pengecualian / Cara Klaim */}
        {activeInfoSheet && (
          <ProductInfoOverlay
            product={selectedProduct}
            type={activeInfoSheet}
            onClose={() => setActiveInfoSheet(null)}
          />
        )}
      </div>
    );
  }

  /* ============================================================================
   * TAMPILAN UTAMA: DAFTAR CARI ASURANSI KECELAKAAN
   * ========================================================================== */
  return (
    <div className="min-h-dvh bg-[#F7F7F7] pb-28">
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
            Cari Asuransi Kecelakaan
          </h1>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 md:px-6 pt-4 space-y-4">
        {/* Banner Kuning-Oranye Header */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#E69512] to-[#F5A623] p-4 md:p-5 text-white shadow-xs">
          <div className="relative z-10 max-w-[65%]">
            <h2 className="text-[15px] md:text-lg font-bold mb-1">
              Asuransi Kecelakaan Diri
            </h2>
            <p className="text-[11.5px] md:text-xs text-white/95 leading-relaxed">
              Dapatkan perlindungan finansial ketika terjadi risiko tidak
              terduga
            </p>
          </div>
          <img
            src="/images/Accident Insurance.png"
            alt="Asuransi Kecelakaan Diri"
            className="absolute bottom-0 right-1 w-28 h-24 md:w-36 md:h-28 object-contain object-right-bottom pointer-events-none"
          />
        </div>

        {/* Daftar Produk */}
        <div className="space-y-3.5">
          {ACCIDENT_PRODUCTS.map((product) => {
            const isExpanded = expandedCardId === product.id;
            const isChecked = compareIds.includes(product.id);

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden"
              >
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.logo}
                        alt={product.provider}
                        className="w-12 h-8 object-contain"
                      />
                      <Link
                        href={`/asuransi/kecelakaan/${product.id}`}
                        className="text-[14px] font-bold text-gray-900 hover:text-[#D81B60]"
                      >
                        {product.name}
                      </Link>
                    </div>

                    <label className="flex items-center gap-1.5 text-[11.5px] text-gray-600 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleCompare(product.id)}
                        className="w-4 h-4 rounded border-gray-300 accent-[#D81B60] cursor-pointer"
                      />
                      <span>Bandingkan</span>
                    </label>
                  </div>

                  <div className="py-3 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-gray-400">
                        Periode Perlindungan
                      </p>
                      <p className="text-[12.5px] font-semibold text-gray-800 mt-0.5">
                        {product.period}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] text-gray-400">Premi</p>
                      <p className="text-[15px] font-bold text-gray-900 mt-0.5">
                        {formatRupiah(product.price)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleExpand(product.id)}
                      className="h-[38px] rounded-lg border border-gray-200 hover:bg-gray-50 text-[12px] font-semibold text-gray-700 flex items-center justify-center gap-1 transition cursor-pointer"
                    >
                      <span>Lihat Manfaat Polis</span>
                      {isExpanded ? (
                        <ChevronUp size={15} />
                      ) : (
                        <ChevronDown size={15} />
                      )}
                    </button>

                    <Link
                      href={`/asuransi/kecelakaan/${product.id}`}
                      className="h-[38px] rounded-lg bg-[#F5A623] hover:bg-[#e59819] text-white text-[12px] font-semibold flex items-center justify-center transition"
                    >
                      Beli Sekarang
                    </Link>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-gray-100 bg-[#FAFAFA]">
                    <div className="bg-[#D81B60] text-white px-4 py-2 text-[12px] font-semibold flex items-center justify-between">
                      <span>Risiko yang dijamin</span>
                      <span>Santunan</span>
                    </div>
                    <div className="divide-y divide-gray-100 px-4">
                      {product.benefits.map((b, idx) => (
                        <div
                          key={idx}
                          className="py-2.5 flex items-start justify-between gap-4 text-[11.5px]"
                        >
                          <span className="text-gray-700 leading-relaxed whitespace-pre-line">
                            {b.risk}
                          </span>
                          <span className="font-bold text-gray-900 shrink-0">
                            {b.compensation}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Bottom Bar Bandingkan */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] z-40 px-4 py-3">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto">
              {comparedProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-1.5 bg-gray-100 rounded-lg px-2.5 py-1.5 shrink-0"
                >
                  <img
                    src={item.logo}
                    alt={item.name}
                    className="h-5 w-7 object-contain"
                  />
                  <span className="text-[11px] font-semibold text-gray-800 max-w-[80px] truncate">
                    {item.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(item.id)}
                    className="text-gray-400 hover:text-gray-700 cursor-pointer"
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              disabled={compareIds.length < 2}
              onClick={handleOpenCompare}
              className={`px-4 py-2.5 rounded-lg text-[12px] font-semibold text-white shrink-0 transition cursor-pointer ${
                compareIds.length >= 2
                  ? 'bg-[#D81B60] hover:bg-[#b81550]'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              Lihat Perbandingan ({compareIds.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}