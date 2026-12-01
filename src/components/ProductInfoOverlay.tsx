'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { AccidentProduct, formatRupiah } from '@/lib/mockAccidentProducts';

export type InfoSheetType = 'terms' | 'exclusions' | 'claim';

export default function ProductInfoOverlay({
  product,
  type,
  onClose,
}: {
  product: AccidentProduct;
  type: InfoSheetType;
  onClose: () => void;
}) {
  // Kunci scroll halaman belakang selama overlay terbuka agar tidak double scrollbar
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  const titleMap: Record<InfoSheetType, string> = {
    terms: 'Syarat dan Ketentuan',
    exclusions: 'Pengecualian',
    claim: 'Cara Klaim',
  };

  return (
    <div className="fixed inset-0 bg-[#F7F7F7] z-50 flex flex-col overflow-hidden">
      {/* 1. Top Header Putih dengan Tombol X di Kiri */}
      <header className="bg-white border-b border-gray-100 shrink-0 z-10">
        <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3.5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="p-1 -ml-1 text-gray-800 hover:opacity-75 cursor-pointer"
          >
            <X size={21} strokeWidth={2} />
          </button>
          <h1 className="text-[16px] font-bold text-gray-900">
            {titleMap[type]}
          </h1>
        </div>

        {/* 2. Sub-Header Ringkasan Produk Putih */}
        <div className="bg-white border-t border-gray-100 shadow-2xs">
          <div className="max-w-3xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={product.logo}
                alt={product.provider}
                className="w-12 h-8 object-contain"
              />
              <span className="text-[14px] font-medium text-gray-900">
                {product.name}
              </span>
            </div>

            <div className="text-right">
              <p className="text-[11px] text-gray-500">Premi</p>
              <p className="text-[15px] font-bold text-gray-900 mt-0.5">
                {formatRupiah(product.price)}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 3. Konten Utama (Scroll hanya aktif jika konten melebihi tinggi layar) */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 py-4 space-y-4">
          {/* TAMPILAN 1: SYARAT DAN KETENTUAN */}
          {type === 'terms' && (
            <div className="bg-white rounded-2xl p-4 md:p-5 shadow-2xs border border-gray-100">
              <h2 className="text-[14px] font-bold text-gray-900 pb-3 border-b border-gray-100">
                Syarat dan Ketentuan
              </h2>
              <div className="pt-3.5 space-y-3.5 text-[13px] text-gray-800 leading-relaxed">
                {product.terms.map((item, idx) => (
                  <p key={idx}>{item}</p>
                ))}
              </div>
            </div>
          )}

          {/* TAMPILAN 2: PENGECUALIAN */}
          {type === 'exclusions' && (
            <div className="bg-white rounded-2xl p-4 md:p-5 shadow-2xs border border-gray-100">
              <h2 className="text-[14px] font-bold text-gray-900 pb-3 border-b border-gray-100">
                Pengecualian
              </h2>
              <div className="pt-4 space-y-5">
                {product.exclusions.map((group, idx) => (
                  <div key={idx}>
                    <div className="flex items-center gap-3 mb-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#FCEBF3] text-[#D81B60] text-[12px] font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h3 className="text-[13.5px] font-bold text-gray-900">
                        {group.title}
                      </h3>
                    </div>

                    <div className="pl-9 space-y-3 text-[12.5px] text-gray-800 leading-relaxed">
                      {group.items.map((subItem, subIdx) => (
                        <p key={subIdx}>{subItem}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAMPILAN 3: CARA KLAIM (2 KARTU PUTIH) */}
          {type === 'claim' && (
            <>
              {/* Kartu 1: Cara Klaim */}
              <div className="bg-white rounded-2xl p-4 md:p-5 shadow-2xs border border-gray-100">
                <h2 className="text-[14px] font-bold text-gray-900 pb-3 border-b border-gray-100">
                  Cara Klaim
                </h2>
                <div className="pt-4 space-y-3.5">
                  {product.claimSteps.map((stepText, idx) => (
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

              {/* Kartu 2: Ketentuan Klaim */}
              <div className="bg-white rounded-2xl p-4 md:p-5 shadow-2xs border border-gray-100">
                <h2 className="text-[14px] font-bold text-gray-900 pb-3 border-b border-gray-100">
                  Ketentuan Klaim
                </h2>
                <div className="pt-3.5 space-y-3.5 text-[13px] text-gray-800 leading-relaxed">
                  {product.claimRules.map((rule, idx) => (
                    <p key={idx}>{rule}</p>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}