'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  SquarePen,
  CarFront,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Check,
  SlidersHorizontal,
  ArrowUpDown,
  X,
  FileText,
  Plus,
} from 'lucide-react';
import {
  VEHICLE_PRODUCTS,
  VEHICLE_FORM_OPTIONS,
  INSURANCE_COMPANIES,
  VehicleCoverageCategory,
  formatRupiah,
} from '@/lib/mockVehicleProducts';

function DaftarAsuransiKendaraanContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Data Kendaraan dari Query Params
  const [vehicleData, setVehicleData] = useState({
    jenis: searchParams.get('jenis') || 'SEDAN',
    plat: searchParams.get('plat') || 'B',
    merk: searchParams.get('merk') || 'TOYOTA',
    model: searchParams.get('model') || 'TOYOTA INNOVA',
    tipe:
      searchParams.get('tipe') || 'ALL NEW KIJANG INNOVA G 2.4 A / T DIESEL',
    tahun: searchParams.get('tahun') || '2023',
  });

  const [draftVehicle, setDraftVehicle] = useState(vehicleData);

  // Filter & Sort States
  const [selectedCategory, setSelectedCategory] = useState<
    'Semua Kategori' | VehicleCoverageCategory
  >('Semua Kategori');
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [draftCompanies, setDraftCompanies] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'default' | 'lowest' | 'highest'>(
    'default'
  );

  // UI Interactive States
  const [expandedBenefits, setExpandedBenefits] = useState<
    Record<string, boolean>
  >({});
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareView, setIsCompareView] = useState(false);
  const [activeCompareId, setActiveCompareId] = useState<string>('');
  const [openCompareInfo, setOpenCompareInfo] = useState<Record<string, boolean>>({});

  // Bottom Sheets
  const [activeSheet, setActiveSheet] = useState<
    'edit_vehicle' | 'category' | 'filter' | 'sort' | null
  >(null);

  const toggleBenefit = (id: string) => {
    setExpandedBenefits((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const filteredProducts = VEHICLE_PRODUCTS.filter((item) => {
    const matchCategory =
      selectedCategory === 'Semua Kategori' ||
      item.coverageCategory === selectedCategory;
    const matchCompany =
      selectedCompanies.length === 0 ||
      selectedCompanies.includes(item.provider);
    return matchCategory && matchCompany;
  }).sort((a, b) => {
    if (sortBy === 'lowest') return a.price - b.price;
    if (sortBy === 'highest') return b.price - a.price;
    return 0;
  });

  const comparedProducts = VEHICLE_PRODUCTS.filter((p) =>
    compareIds.includes(p.id)
  );

  const vehicleSummaryText = `${vehicleData.plat}, ${
    vehicleData.merk.charAt(0) + vehicleData.merk.slice(1).toLowerCase()
  }, ${vehicleData.model
    .split(' ')
    .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
    .join(' ')}`;

  const queryVehicle = new URLSearchParams(vehicleData).toString();

  /* ==========================================================================
   * LAYAR FULL-SCREEN: PERBANDINGAN PRODUK ASURANSI (GAMBAR 3, 4, & 5 FIGMA)
   * ======================================================================== */
  if (isCompareView) {
    const currentProduct =
      comparedProducts.find((p) => p.id === activeCompareId) ||
      comparedProducts[0] ||
      VEHICLE_PRODUCTS[0];

    const isTlo = currentProduct.coverageCategory === 'Total Lost Only (TLO)';

    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col justify-between">
        <div>
          {/* Top Bar Putih */}
          <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
            <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsCompareView(false)}
                className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-[16px] font-bold text-gray-900">
                Perbandingan Produk Asuransi
              </h1>
            </div>
          </header>

          {/* 3 Slot Kartu Produk di Bagian Atas */}
          <div className="bg-white border-b border-gray-100 py-3.5 px-4 md:px-6">
            <div className="max-w-3xl mx-auto grid grid-cols-3 gap-2.5">
              {[0, 1, 2].map((slotIdx) => {
                const item = comparedProducts[slotIdx];
                if (!item) {
                  return (
                    <button
                      key={slotIdx}
                      type="button"
                      onClick={() => setIsCompareView(false)}
                      className="rounded-xl bg-[#FCEBF3] hover:bg-[#f9dce9] p-3 flex flex-col items-center justify-center text-center min-h-[112px] transition cursor-pointer"
                    >
                      <Plus size={20} className="text-[#D81B60] mb-1.5" />
                      <span className="text-[10.5px] font-medium text-[#D81B60] leading-tight">
                        Tambah Produk
                        <br />
                        Asuransi
                      </span>
                    </button>
                  );
                }

                const isSelected = currentProduct.id === item.id;

                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveCompareId(item.id)}
                    className={`relative rounded-xl p-2.5 flex flex-col items-center justify-between text-center min-h-[112px] transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFF7FB] border-2 border-[#D81B60]'
                        : 'bg-white border border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {/* Tombol Hapus Slot (x) */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const nextIds = compareIds.filter(
                          (cid) => cid !== item.id
                        );
                        setCompareIds(nextIds);
                        if (nextIds.length === 0) {
                          setIsCompareView(false);
                        } else if (activeCompareId === item.id) {
                          setActiveCompareId(nextIds[0]);
                        }
                      }}
                      className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#FCEBF3] text-[#D81B60] flex items-center justify-center shadow-2xs cursor-pointer"
                    >
                      <X size={11} strokeWidth={2.5} />
                    </button>

                    <div className="h-9 flex items-center justify-center mt-1">
                      <img
                        src={item.logo}
                        alt={item.name}
                        className="max-h-7 max-w-[70px] object-contain"
                      />
                    </div>

                    <p className="text-[11px] text-gray-800 line-clamp-1 w-full mt-1">
                      {item.name}
                    </p>

                    <p className="text-[10.5px] font-bold text-gray-900 mt-0.5">
                      {formatRupiah(item.price)}
                      <span className="font-normal">/Tahun</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 space-y-3.5">
            {/* 2 Kartu Info Singkat: Periode Perlindungan & Kisaran harga mobil */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-2xl p-3.5 shadow-2xs border border-gray-100">
                <p className="text-[11.5px] text-gray-500">
                  Periode Perlindungan
                </p>
                <p className="text-[14px] font-bold text-gray-900 mt-1">
                  1 Tahun
                </p>
              </div>
              <div className="bg-white rounded-2xl p-3.5 shadow-2xs border border-gray-100">
                <p className="text-[11.5px] text-gray-500">
                  Kisaran harga mobil
                </p>
                <p className="text-[14px] font-bold text-gray-900 mt-1">
                  Rp 583.200.000
                </p>
              </div>
            </div>

            {/* Tabel Magenta 1: Jaminan Perlindungan Asuransi Kendaraan */}
            <div className="rounded-2xl overflow-hidden shadow-2xs border border-gray-100">
              <div
                className="text-white text-[13px] font-bold px-4 py-3"
                style={{
                  background:
                    'linear-gradient(90deg, #B81260 0%, #DF1B6B 100%)',
                }}
              >
                Jaminan Perlindungan Asuransi Kendaraan
              </div>
              <div className="bg-white divide-y divide-gray-100 text-[12.5px]">
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <span className="text-gray-700">Menanggung kerusakan</span>
                  <span className="font-bold text-gray-900 text-right">
                    {isTlo
                      ? 'Sebagian & Total Saja'
                      : 'Sebagian & Total (All Risk)'}
                  </span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <span className="text-gray-700">
                    Menanggung kehilangan kendaraan
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-gray-900 shrink-0">
                    <Check
                      size={15}
                      className="text-[#2E7D32]"
                      strokeWidth={2.5}
                    />
                    <span>Ya</span>
                  </span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <span className="text-gray-700">
                    Menanggung pencurian kendaraan
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-gray-900 shrink-0">
                    <Check
                      size={15}
                      className="text-[#2E7D32]"
                      strokeWidth={2.5}
                    />
                    <span>Ya</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Tabel Magenta 2: Fitur */}
            <div className="rounded-2xl overflow-hidden shadow-2xs border border-gray-100">
              <div
                className="text-white text-[13px] font-bold px-4 py-3"
                style={{
                  background:
                    'linear-gradient(90deg, #B81260 0%, #DF1B6B 100%)',
                }}
              >
                Fitur
              </div>
              <div className="bg-white divide-y divide-gray-100 text-[12.5px] text-gray-800">
                {[
                  'Tersedia bengkel rekanan',
                  'Layanan derek gratis',
                  'Tanpa Survey',
                  'Emergency Road Assistance 24 jam',
                  'Hotline 24 jam',
                ].map((fitur) => (
                  <div key={fitur} className="px-4 py-3">
                    {fitur}
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Kartu Accordion: Syarat dan Ketentuan, Pengecualian, Cara Klaim */}
            <div className="space-y-2.5">
              {[
                {
                  key: 'snk',
                  title: 'Syarat dan Ketentuan',
                  body: 'Usia kendaraan maksimal 10 tahun untuk paket Comprehensive dan 15 tahun untuk paket TLO. Polis aktif setelah pembayaran premi terverifikasi.',
                },
                {
                  key: 'pengecualian',
                  title: 'Pengecualian',
                  body: 'Kerusakan akibat pengemudi tidak memiliki SIM sah, melanggar rambu lalu lintas, atau digunakan untuk balapan/tindak kejahatan.',
                },
                {
                  key: 'klaim',
                  title: 'Cara Klaim',
                  body: 'Laporkan kejadian maksimal 5x24 jam melalui menu Klaim Polis di aplikasi dengan melampirkan foto kerusakan, STNK, dan SIM pengemudi.',
                },
              ].map((sec) => {
                const isOpen = !!openCompareInfo[sec.key];
                return (
                  <div
                    key={sec.key}
                    className="bg-white rounded-2xl shadow-2xs border border-gray-100 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenCompareInfo((p) => ({
                          ...p,
                          [sec.key]: !p[sec.key],
                        }))
                      }
                      className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="text-[13.5px] font-semibold text-gray-900">
                        {sec.title}
                      </span>
                      <ChevronRight
                        size={18}
                        className={`text-gray-700 transition-transform ${
                          isOpen ? 'rotate-90' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 pt-2 border-t border-gray-100 text-[12px] text-gray-600 leading-relaxed">
                        {sec.body}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tombol Kuning Bawah: Beli Asuransi Ini */}
        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-6 pb-6">
          <button
            type="button"
            onClick={() =>
              router.push(
                `/asuransi/kendaraan/${currentProduct.id}/beli?${queryVehicle}`
              )
            }
            className="w-full h-[48px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14.5px] transition cursor-pointer"
          >
            Beli Asuransi Ini
          </button>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * LAYAR UTAMA: DAFTAR ASURANSI KENDARAAN (GAMBAR 1 & 2 FIGMA)
   * ======================================================================== */
  return (
    <div className="min-h-dvh bg-[#F7F7F7] flex flex-col pb-24">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-[16px] font-bold text-gray-900">
            Daftar Asuransi Kendaraan
          </h1>
        </div>
      </header>

      <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4">
        {/* 2 Pill Bar Atas */}
        <div className="grid grid-cols-2 gap-2.5 mb-3">
          <button
            type="button"
            onClick={() => {
              setDraftVehicle(vehicleData);
              setActiveSheet('edit_vehicle');
            }}
            className="bg-[#FFF4E0] hover:bg-[#ffecd0] rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-left transition cursor-pointer"
          >
            <SquarePen size={16} className="text-[#F5A623] shrink-0" />
            <span className="text-[12px] font-medium text-gray-900 truncate">
              {vehicleSummaryText}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSheet('category')}
            className="bg-[#FFF4E0] hover:bg-[#ffecd0] rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-left transition cursor-pointer"
          >
            <div className="flex items-center gap-2 min-w-0">
              <CarFront size={16} className="text-[#F5A623] shrink-0" />
              <span className="text-[12px] font-medium text-gray-900 truncate">
                {selectedCategory === 'Total Lost Only (TLO)'
                  ? 'TLO'
                  : selectedCategory}
              </span>
            </div>
            <ChevronDown size={15} className="text-gray-700 shrink-0" />
          </button>
        </div>

        {/* Pill Hapus Filter (Muncul saat filter perusahaan asuransi aktif) */}
        {selectedCompanies.length > 0 && (
          <div className="mb-3">
            <button
              type="button"
              onClick={() => setSelectedCompanies([])}
              className="inline-flex items-center gap-1.5 bg-white border border-[#D81B60] text-[#D81B60] text-[11.5px] font-medium px-3 py-1 rounded-full hover:bg-[#FCEBF3] transition cursor-pointer"
            >
              <span>Hapus Filter</span>
              <X size={13} />
            </button>
          </div>
        )}

        <p className="text-[12.5px] text-gray-800 mb-3">
          Menampilkan{' '}
          <span className="font-bold">{filteredProducts.length}</span> Asuransi
          Kendaraan
        </p>

        <div className="space-y-3.5">
          {filteredProducts.map((product) => {
            const isBenefitOpen = !!expandedBenefits[product.id];
            const isCompared = compareIds.includes(product.id);

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="bg-[#FCEBF3] text-[#D81B60] text-[11px] font-semibold px-3 py-1 rounded-full">
                    {product.coverageBadge}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleCompare(product.id)}
                    className={`flex items-center gap-2 px-3 py-1 rounded-lg border text-[12px] font-medium transition cursor-pointer ${
                      isCompared
                        ? 'bg-[#FCEBF3] border-[#D81B60] text-[#D81B60]'
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span>Bandingkan</span>
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center border ${
                        isCompared
                          ? 'bg-[#D81B60] border-[#D81B60] text-white'
                          : 'bg-white border-gray-300'
                      }`}
                    >
                      {isCompared && <Check size={11} strokeWidth={3} />}
                    </span>
                  </button>
                </div>

                <div className="flex items-center gap-3 pb-3.5 border-b border-gray-100">
                  <div className="w-15 h-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center p-1.5 shrink-0">
                    <img
                      src={product.logo}
                      alt={product.provider}
                      className="max-h-7 max-w-full object-contain"
                    />
                  </div>
                  <h2 className="text-[14.5px] font-bold text-gray-900">
                    {product.name}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2 py-3 border-b border-gray-100">
                  {product.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="inline-flex items-center gap-1.5 bg-gray-50 text-gray-800 text-[11px] font-medium px-2.5 py-1 rounded-full"
                    >
                      <span className="w-3.5 h-3.5 rounded-full bg-[#2E7D32] text-white flex items-center justify-center shrink-0">
                        <Check size={9} strokeWidth={3} />
                      </span>
                      <span>{hl}</span>
                    </span>
                  ))}
                </div>

                <div className="py-3 flex items-end justify-between gap-2">
                  <span className="text-[13px] font-medium text-gray-800">
                    Premi
                  </span>
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-1.5 text-[11px]">
                      <span className="text-gray-400 line-through">
                        {formatRupiah(product.originalPrice)}
                      </span>
                      <span className="text-[#D81B60] font-semibold">
                        {product.discountLabel}
                      </span>
                    </div>
                    <p className="text-[15.5px] font-bold text-gray-900 mt-0.5">
                      {formatRupiah(product.price)}
                      <span className="text-[12px] font-normal text-gray-600">
                        / Tahun
                      </span>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => toggleBenefit(product.id)}
                    className="h-[40px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[12.5px] flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <span>Lihat Manfaat Polis</span>
                    {isBenefitOpen ? (
                      <ChevronUp size={15} />
                    ) : (
                      <ChevronDown size={15} />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      router.push(
                        `/asuransi/kendaraan/${product.id}/beli?${queryVehicle}`
                      )
                    }
                    className="h-[40px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[12.5px] transition cursor-pointer"
                  >
                    Beli Sekarang
                  </button>
                </div>

                {isBenefitOpen && (
                  <div className="mt-3.5 rounded-xl overflow-hidden border border-gray-100">
                    <div
                      className="text-white text-[12.5px] font-bold px-3.5 py-2.5"
                      style={{
                        background:
                          'linear-gradient(90deg, #B81260 0%, #DF1B6B 100%)',
                      }}
                    >
                      Manfaat yang kamu dapat
                    </div>
                    <div className="bg-white divide-y divide-gray-100 text-[12px]">
                      <div className="px-3.5 py-2.5 flex items-center justify-between font-bold text-gray-900">
                        <span>Risiko yang dijamin</span>
                        <span>Jaminan</span>
                      </div>
                      {product.benefits.map((b, i) => (
                        <div
                          key={i}
                          className="px-3.5 py-2.5 flex items-center justify-between gap-3"
                        >
                          <span className="text-gray-700">{b.risk}</span>
                          {b.isCheck ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-gray-900 shrink-0">
                              <Check
                                size={14}
                                className="text-[#2E7D32]"
                                strokeWidth={2.5}
                              />
                              <span>{b.coverage}</span>
                            </span>
                          ) : (
                            <span className="font-semibold text-gray-900 text-right">
                              {b.coverage}
                            </span>
                          )}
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

      {/* STICKY FOOTER: TRAY BANDINGKAN ATAU BAR FILTER & URUTKAN */}
      {compareIds.length > 0 ? (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-6px_24px_rgba(0,0,0,0.08)] z-30">
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100">
              {[0, 1, 2].map((slotIdx) => {
                const item = comparedProducts[slotIdx];
                if (!item) {
                  return (
                    <div
                      key={slotIdx}
                      className="p-3 bg-gray-50/70 flex flex-col items-center justify-center text-center min-h-[78px]"
                    >
                      <FileText size={16} className="text-gray-400 mb-1" />
                      <span className="text-[10px] text-gray-400 leading-tight">
                        Pilih Produk
                        <br />
                        Asuransi lainnya
                      </span>
                    </div>
                  );
                }
                return (
                  <div
                    key={item.id}
                    className="p-3 relative flex flex-col items-center justify-center text-center min-h-[78px]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleCompare(item.id)}
                      className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#FCEBF3] text-[#D81B60] flex items-center justify-center cursor-pointer"
                    >
                      <X size={10} strokeWidth={3} />
                    </button>
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="h-5 object-contain mb-1"
                    />
                    <p className="text-[10.5px] font-medium text-gray-900 line-clamp-1">
                      {item.name}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="p-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="h-[42px] rounded-xl bg-[#FCEBF3] hover:bg-[#f9dce9] text-[#D81B60] font-semibold text-[13.5px] transition cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={compareIds.length < 2}
                onClick={() => {
                  setActiveCompareId(compareIds[0]);
                  setIsCompareView(true);
                }}
                className={`h-[42px] rounded-xl font-semibold text-[13.5px] text-white transition cursor-pointer ${
                  compareIds.length >= 2
                    ? 'bg-[#D81B60] hover:bg-[#b81550]'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                Lihat Perbandingan
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30">
          <div className="max-w-3xl mx-auto grid grid-cols-2 divide-x divide-gray-200 h-13">
            <button
              type="button"
              onClick={() => {
                setDraftCompanies(selectedCompanies);
                setActiveSheet('filter');
              }}
              className="flex items-center justify-center gap-2 text-[13.5px] font-semibold text-gray-900 hover:bg-gray-50 cursor-pointer"
            >
              <SlidersHorizontal size={16} />
              <span>
                Filter
                {selectedCompanies.length > 0
                  ? ` (${selectedCompanies.length})`
                  : ''}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSheet('sort')}
              className="flex items-center justify-center gap-2 text-[13.5px] font-semibold text-gray-900 hover:bg-gray-50 cursor-pointer"
            >
              <ArrowUpDown size={16} />
              <span>Urutkan</span>
            </button>
          </div>
        </div>
      )}

      {/* BOTTOM SHEET FILTER PERUSAHAAN ASURANSI */}
      {activeSheet === 'filter' && (
        <div className="fixed inset-0 bg-black/55 z-50 flex items-end md:items-center justify-center">
          <div className="w-full max-w-md bg-white rounded-t-3xl md:rounded-2xl p-5 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-gray-900">Filter</h3>
              <button
                type="button"
                onClick={() => setActiveSheet(null)}
                className="p-1 text-gray-700 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-[13.5px] font-bold text-gray-900 mb-3">
              Perusahaan Asuransi
            </p>

            <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
              {INSURANCE_COMPANIES.map((company) => {
                const checked = draftCompanies.includes(company);
                return (
                  <label
                    key={company}
                    onClick={() =>
                      setDraftCompanies((prev) =>
                        prev.includes(company)
                          ? prev.filter((c) => c !== company)
                          : [...prev, company]
                      )
                    }
                    className="flex items-center gap-3 cursor-pointer select-none"
                  >
                    <span
                      className={`w-5 h-5 rounded flex items-center justify-center border transition ${
                        checked
                          ? 'bg-[#F5A623] border-[#F5A623] text-white'
                          : 'bg-white border-gray-300'
                      }`}
                    >
                      {checked && <Check size={13} strokeWidth={3} />}
                    </span>
                    <span className="text-[13.5px] text-gray-800">
                      {company}
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-5 mt-4">
              <button
                type="button"
                onClick={() => setDraftCompanies([])}
                className="h-[44px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[14px] transition cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedCompanies(draftCompanies);
                  setActiveSheet(null);
                }}
                className="h-[44px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] transition cursor-pointer"
              >
                Terapkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM SHEET KATEGORI ASURANSI KENDARAAN */}
      {activeSheet === 'category' && (
        <div className="fixed inset-0 bg-black/55 z-50 flex items-end md:items-center justify-center">
          <div className="w-full max-w-md bg-white rounded-t-3xl md:rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-gray-900">
                Kategori Asuransi Kendaraan
              </h3>
              <button
                type="button"
                onClick={() => setActiveSheet(null)}
                className="p-1 text-gray-700 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 pb-2">
              {(
                [
                  'Semua Kategori',
                  'Comprehensive',
                  'Total Lost Only (TLO)',
                ] as const
              ).map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setActiveSheet(null);
                    }}
                    className="w-full flex items-center gap-3 text-left cursor-pointer"
                  >
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-[#F5A623]' : 'border-gray-300'
                      }`}
                    >
                      {isSelected && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                      )}
                    </span>
                    <span className="text-[14px] font-medium text-gray-900">
                      {cat}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM SHEET UBAH DATA KENDARAAN */}
      {activeSheet === 'edit_vehicle' && (
        <div className="fixed inset-0 bg-black/55 z-50 flex items-end md:items-center justify-center">
          <div className="w-full max-w-md bg-white rounded-t-3xl md:rounded-2xl p-5 max-h-[88vh] flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-gray-900">
                Ubah Data Kendaraan
              </h3>
              <button
                type="button"
                onClick={() => setActiveSheet(null)}
                className="p-1 text-gray-700 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-0.5">
              <SheetSelect
                label="Model Mobil"
                value={draftVehicle.model}
                options={
                  VEHICLE_FORM_OPTIONS.modelByMerk[draftVehicle.merk] || [
                    'TOYOTA INNOVA',
                  ]
                }
                onChange={(val) =>
                  setDraftVehicle({ ...draftVehicle, model: val })
                }
              />
              <SheetSelect
                label="Tipe Mobil"
                value={draftVehicle.tipe}
                options={
                  VEHICLE_FORM_OPTIONS.tipeByModel[draftVehicle.model] ||
                  VEHICLE_FORM_OPTIONS.tipeByModel.default
                }
                onChange={(val) =>
                  setDraftVehicle({ ...draftVehicle, tipe: val })
                }
              />
              <SheetSelect
                label="Plat Mobil"
                value={draftVehicle.plat}
                options={VEHICLE_FORM_OPTIONS.plat}
                onChange={(val) =>
                  setDraftVehicle({ ...draftVehicle, plat: val })
                }
              />
              <SheetSelect
                label="Merk Mobil"
                value={draftVehicle.merk}
                options={VEHICLE_FORM_OPTIONS.merk}
                onChange={(val) =>
                  setDraftVehicle({ ...draftVehicle, merk: val })
                }
              />
              <SheetSelect
                label="Tahun Mobil"
                value={draftVehicle.tahun}
                options={VEHICLE_FORM_OPTIONS.tahun}
                onChange={(val) =>
                  setDraftVehicle({ ...draftVehicle, tahun: val })
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-5 mt-3">
              <button
                type="button"
                onClick={() => setActiveSheet(null)}
                className="h-[44px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[14px] transition cursor-pointer"
              >
                Kembali
              </button>
              <button
                type="button"
                onClick={() => {
                  setVehicleData(draftVehicle);
                  setActiveSheet(null);
                }}
                className="h-[44px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] transition cursor-pointer"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM SHEET URUTKAN */}
      {activeSheet === 'sort' && (
        <div className="fixed inset-0 bg-black/55 z-50 flex items-end md:items-center justify-center">
          <div className="w-full max-w-md bg-white rounded-t-3xl md:rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-gray-900">Urutkan</h3>
              <button
                type="button"
                onClick={() => setActiveSheet(null)}
                className="p-1 text-gray-700 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 pb-2">
              {[
                { key: 'default', label: 'Rekomendasi Terbaik' },
                { key: 'lowest', label: 'Harga Premi Terendah' },
                { key: 'highest', label: 'Harga Premi Tertinggi' },
              ].map((opt) => {
                const isSelected = sortBy === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      setSortBy(opt.key as typeof sortBy);
                      setActiveSheet(null);
                    }}
                    className="w-full flex items-center gap-3 text-left cursor-pointer"
                  >
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-[#F5A623]' : 'border-gray-300'
                      }`}
                    >
                      {isSelected && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                      )}
                    </span>
                    <span className="text-[14px] font-medium text-gray-900">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SheetSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}) {
  return (
    <div className="bg-white rounded-xl px-4 py-2.5 border border-gray-200">
      <label className="block text-[10.5px] text-gray-400 mb-0.5">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-[13px] font-medium text-gray-900 bg-transparent focus:outline-none cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function DaftarAsuransiKendaraanPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F7F7]" />}>
      <DaftarAsuransiKendaraanContent />
    </Suspense>
  );
}