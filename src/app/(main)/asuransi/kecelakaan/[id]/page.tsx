'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { ACCIDENT_PRODUCTS, formatRupiah } from '@/lib/mockAccidentProducts';
import ProductInfoOverlay, {
  InfoSheetType,
} from '@/components/ProductInfoOverlay';

function DetailProdukKecelakaanContent() {
  const params = useParams();
  const router = useRouter();
  const [activeSheet, setActiveSheet] = useState<InfoSheetType | null>(null);

  const product =
    ACCIDENT_PRODUCTS.find((p) => p.id === params.id) || ACCIDENT_PRODUCTS[0];

  return (
    <div className="min-h-dvh bg-[#F7F7F7] flex flex-col">
      {/* Header */}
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
            Detail Asuransi
          </h1>
        </div>
      </header>

      {/* Konten Utama */}
      <div className="flex-1 max-w-3xl w-full mx-auto px-4 md:px-6 py-4 space-y-3.5 pb-24">
        {/* Ringkasan Produk */}
        <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
          <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
            <img
              src={product.logo}
              alt={product.provider}
              className="w-12 h-8 object-contain"
            />
            <div>
              <h2 className="text-[15px] font-bold text-gray-900">
                {product.name}
              </h2>
              <p className="text-[11.5px] text-gray-500">{product.provider}</p>
            </div>
          </div>

          <div className="pt-3 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-gray-400">Periode Perlindungan</p>
              <p className="text-[13px] font-semibold text-gray-800 mt-0.5">
                {product.period}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-gray-400">Premi</p>
              <p className="text-[16px] font-bold text-[#F5A623] mt-0.5">
                {formatRupiah(product.price)}
              </p>
            </div>
          </div>
        </div>

        {/* Tabel Risiko yang Dijamin */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xs border border-gray-100">
          <div className="bg-[#D81B60] text-white px-4 py-2.5 text-[12.5px] font-semibold flex items-center justify-between">
            <span>Risiko yang dijamin</span>
            <span>Santunan</span>
          </div>
          <div className="divide-y divide-gray-100 px-4">
            {product.benefits.map((b, idx) => (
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
        <div className="bg-white rounded-2xl divide-y divide-gray-100 shadow-2xs border border-gray-100">
          <button
            type="button"
            onClick={() => setActiveSheet('terms')}
            className="w-full px-4 py-3.5 flex items-center justify-between text-[13px] font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer"
          >
            <span>Syarat dan Ketentuan</span>
            <ChevronRight size={18} className="text-gray-400" />
          </button>

          <button
            type="button"
            onClick={() => setActiveSheet('exclusions')}
            className="w-full px-4 py-3.5 flex items-center justify-between text-[13px] font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer"
          >
            <span>Pengecualian</span>
            <ChevronRight size={18} className="text-gray-400" />
          </button>

          <button
            type="button"
            onClick={() => setActiveSheet('claim')}
            className="w-full px-4 py-3.5 flex items-center justify-between text-[13px] font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer"
          >
            <span>Cara Klaim</span>
            <ChevronRight size={18} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Sticky Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 z-30">
        <div className="max-w-3xl mx-auto">
          <Link
            href={`/asuransi/kecelakaan/${product.id}/beli`}
            className="w-full h-[46px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] flex items-center justify-center transition"
          >
            Beli Asuransi Ini
          </Link>
        </div>
      </div>

      {/* Full-Screen Overlay S&K / Pengecualian / Cara Klaim */}
      {activeSheet && (
        <ProductInfoOverlay
          product={product}
          type={activeSheet}
          onClose={() => setActiveSheet(null)}
        />
      )}
    </div>
  );
}

export default function DetailProdukKecelakaanPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F7F7]" />}>
      <DetailProdukKecelakaanContent />
    </Suspense>
  );
}