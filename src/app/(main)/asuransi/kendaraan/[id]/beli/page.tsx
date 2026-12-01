'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Check, ChevronDown } from 'lucide-react';
import { VEHICLE_PRODUCTS, formatRupiah } from '@/lib/mockVehicleProducts';

const ADDON_ITEMS = [
  { key: 'terorisme', label: 'Terorisme', price: 45000 },
  { key: 'tjhpk', label: 'TJHPK', price: 85000 },
  {
    key: 'bengkelAtpm',
    label: 'Fasilitas Bengkel Authorized/ATPM',
    price: 90000,
  },
  { key: 'kecelakaanDiri', label: 'Kecelakaan Diri', price: 50000 },
  {
    key: 'banjir',
    label: 'Banjir Termasuk Angin Topan',
    price: 75000,
  },
  {
    key: 'cetakPolis',
    label: 'Permintaan Cetak Polis',
    price: 25000,
  },
  { key: 'gempa', label: 'Gempa Bumi, Tsunami', price: 75000 },
  {
    key: 'kecelakaanPenumpang',
    label: 'Kecelakaan Penumpang',
    price: 95000,
  },
  { key: 'huruHara', label: 'Huru Hara', price: 65000 },
  { key: 'autolicin', label: 'Fitur Autolicin', price: 40000 },
];

const TJHPK_PRICES = [
  'Rp 10.000.000',
  'Rp 25.000.000',
  'Rp 50.000.000',
  'Rp 100.000.000',
];

const PASSENGER_PRICES = [
  'Rp 10.000.000',
  'Rp 25.000.000',
  'Rp 50.000.000',
];

const PASSENGER_COUNTS = ['1 Orang', '2 Orang', '3 Orang', '4 Orang', '5 Orang'];

function PerluasanJaminanKendaraanContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  const product =
    VEHICLE_PRODUCTS.find((p) => p.id === params.id) || VEHICLE_PRODUCTS[0];

  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>(
    {}
  );
  const [tjhpkPrice, setTjhpkPrice] = useState('');
  const [passengerPrice, setPassengerPrice] = useState('');
  const [passengerCount, setPassengerCount] = useState('1 Orang');
  const [period, setPeriod] = useState('1 Tahun');

  const toggleAddon = (key: string) => {
    setSelectedAddons((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Hitung total premi dasar + perluasan yang dicentang
  const addonsTotal = ADDON_ITEMS.reduce(
    (sum, item) => (selectedAddons[item.key] ? sum + item.price : sum),
    0
  );
  const totalPremium = product.price + addonsTotal;

  const handleContinue = () => {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.set('totalPremi', String(totalPremium));
    nextParams.set('periode', period);

    const activeLabels = ADDON_ITEMS.filter((a) => selectedAddons[a.key]).map(
      (a) => a.label
    );
    if (activeLabels.length > 0) {
      nextParams.set('perluasan', activeLabels.join(','));
    }

    router.push(
      `/asuransi/kendaraan/${product.id}/beli/form?${nextParams.toString()}`
    );
  };

  return (
    <div className="min-h-dvh bg-[#F7F7F7] flex flex-col justify-between">
      <div>
        {/* Top Bar Putih */}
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
              Perluasan Jaminan Asuransi
            </h1>
          </div>
        </header>

        {/* Sub-header Info Produk & Premi Dasar */}
        <div className="bg-white border-b border-gray-100 px-4 md:px-6 py-3">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={product.logo}
                alt={product.provider}
                className="h-6 max-w-[46px] object-contain shrink-0"
              />
              <span className="text-[13px] font-medium text-gray-900 truncate">
                {product.name}
              </span>
            </div>

            <div className="text-right shrink-0">
              <p className="text-[10.5px] text-gray-400">Premi Dasar</p>
              <p className="text-[12.5px] font-bold text-gray-900">
                {formatRupiah(product.price)}
                <span className="font-normal">/Tahun</span>
              </p>
            </div>
          </div>
        </div>

        {/* Kartu Daftar Checkbox Perluasan Jaminan */}
        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 pb-6">
          <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
            <h2 className="text-[13.5px] font-bold text-gray-900 pb-3.5 border-b border-gray-100 mb-3.5">
              Perluasan Jaminan Asuransi
            </h2>

            <div className="space-y-4">
              {ADDON_ITEMS.map((item) => {
                const isChecked = !!selectedAddons[item.key];
                return (
                  <div key={item.key}>
                    <label
                      onClick={() => toggleAddon(item.key)}
                      className="flex items-center gap-3 cursor-pointer select-none"
                    >
                      <span
                        className={`w-5 h-5 rounded flex items-center justify-center border transition shrink-0 ${
                          isChecked
                            ? 'bg-[#F5A623] border-[#F5A623] text-white'
                            : 'bg-white border-gray-300'
                        }`}
                      >
                        {isChecked && <Check size={13} strokeWidth={3} />}
                      </span>
                      <span className="text-[13.5px] text-gray-800">
                        {item.label}
                      </span>
                    </label>

                    {/* Sub-dropdown saat TJHPK dicentang */}
                    {item.key === 'tjhpk' && isChecked && (
                      <div className="mt-3">
                        <InlineSelect
                          value={tjhpkPrice}
                          placeholder="Pilih Harga"
                          options={TJHPK_PRICES}
                          onChange={setTjhpkPrice}
                        />
                      </div>
                    )}

                    {/* 2 Sub-dropdown saat Kecelakaan Penumpang dicentang */}
                    {item.key === 'kecelakaanPenumpang' && isChecked && (
                      <div className="mt-3 space-y-2.5">
                        <InlineSelect
                          value={passengerPrice}
                          placeholder="Pilih Harga"
                          options={PASSENGER_PRICES}
                          onChange={setPassengerPrice}
                        />
                        <InlineSelect
                          value={passengerCount}
                          placeholder="Jumlah Orang"
                          options={PASSENGER_COUNTS}
                          onChange={setPassengerCount}
                        />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Bagian Lama Perlindungan */}
              <div className="pt-2">
                <h3 className="text-[13.5px] font-bold text-gray-900 mb-2.5">
                  Lama Perlindungan
                </h3>
                <InlineSelect
                  value={period}
                  placeholder="Pilih Lama Perlindungan"
                  options={['1 Tahun', '2 Tahun', '3 Tahun']}
                  onChange={setPeriod}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Sticky Bawah: Total Premi & Tombol Lanjutkan */}
      <div className="bg-white border-t border-gray-100 px-4 md:px-6 pt-3.5 pb-5 sticky bottom-0 z-30">
        <div className="max-w-3xl mx-auto space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-gray-800">Total Premi</span>
            <p className="text-[15.5px] font-bold text-gray-900">
              {formatRupiah(totalPremium)}{' '}
              <span className="text-[12.5px] font-normal text-gray-700">
                / Tahun
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={handleContinue}
            className="w-full h-[46px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14.5px] transition cursor-pointer"
          >
            Lanjutkan
          </button>
        </div>
      </div>
    </div>
  );
}

function InlineSelect({
  value,
  placeholder,
  options,
  onChange,
}: {
  value: string;
  placeholder: string;
  options: string[];
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className={`w-full bg-white rounded-xl px-4 h-[48px] border flex items-center justify-between text-left transition cursor-pointer ${
          open
            ? 'border-[#D81B60] ring-2 ring-[#D81B60]/15'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <span
          className={`text-[13px] ${
            value ? 'font-medium text-gray-900' : 'text-gray-400'
          }`}
        >
          {value || placeholder}
        </span>
        <ChevronDown
          size={17}
          className={`transition-transform ${
            open ? 'rotate-180 text-[#D81B60]' : 'text-gray-700'
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.09)] border border-gray-100 py-1.5 z-40 max-h-52 overflow-y-auto">
          {options.map((opt) => {
            const isSelected = value === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={`w-full px-4 py-2.5 text-left text-[13px] flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-[#FCEBF3] text-[#D81B60] font-semibold'
                    : 'text-gray-700 hover:bg-gray-50 font-medium'
                }`}
              >
                <span>{opt}</span>
                {isSelected && (
                  <Check size={14} className="text-[#D81B60]" strokeWidth={2.5} />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function PerluasanJaminanKendaraanPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F7F7]" />}>
      <PerluasanJaminanKendaraanContent />
    </Suspense>
  );
}
