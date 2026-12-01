'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { X, ChevronDown, Check, ShieldCheck } from 'lucide-react';
import { VEHICLE_FORM_OPTIONS } from '@/lib/mockVehicleProducts';

export default function CariAsuransiKendaraanPage() {
  const router = useRouter();

  const [vehicleData, setVehicleData] = useState({
    jenis: '',
    plat: '',
    merk: '',
    model: '',
    tipe: '',
    tahun: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const modelOptions = vehicleData.merk
    ? VEHICLE_FORM_OPTIONS.modelByMerk[vehicleData.merk] || []
    : [];

  const tipeOptions = vehicleData.model
    ? VEHICLE_FORM_OPTIONS.tipeByModel[vehicleData.model] ||
      VEHICLE_FORM_OPTIONS.tipeByModel.default
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !vehicleData.jenis ||
      !vehicleData.plat ||
      !vehicleData.merk ||
      !vehicleData.model ||
      !vehicleData.tipe ||
      !vehicleData.tahun
    ) {
      setErrorMsg('Harap lengkapi seluruh data kendaraan terlebih dahulu.');
      return;
    }
    setErrorMsg('');
    setIsSearching(true);

    const query = new URLSearchParams(vehicleData).toString();
    setTimeout(() => {
      router.push(`/asuransi/kendaraan/daftar?${query}`);
    }, 1200);
  };

  /* ==========================================================================
   * LOADING SCREEN: "Sedang mencari asuransi terbaik" (GAMBAR 3 FIGMA)
   * ======================================================================== */
  if (isSearching) {
    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col items-center justify-center px-6 text-center">
        <div className="flex items-center gap-2 mb-5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F4A4C0] animate-bounce [animation-delay:-0.3s]" />
          <span className="w-3 h-3 rounded-full bg-[#D81B60] animate-bounce [animation-delay:-0.15s]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#E95B8F] animate-bounce" />
        </div>
        <p className="text-[14.5px] font-medium text-[#D81B60]">
          Sedang mencari asuransi terbaik
        </p>
      </div>
    );
  }

  /* ==========================================================================
   * FORM PENCARIAN ASURANSI KENDARAAN (GAMBAR 1 & 2 FIGMA)
   * ======================================================================== */
  return (
    <div className="min-h-dvh bg-[#F7F7F7] flex flex-col">
      {/* Header Top Bar Putih dengan Tombol Close (X) */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Tutup"
            className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
          >
            <X size={21} />
          </button>
          <h1 className="text-[16px] font-bold text-gray-900">
            Asuransi Kendaraan
          </h1>
        </div>
      </header>

      {/* Banner Magenta */}
      <section
        className="w-full py-5 px-4 md:px-6 text-white relative overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #B81260 0%, #DF1B6B 100%)',
        }}
      >
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <div className="max-w-[235px] sm:max-w-md">
            <h2 className="text-[16px] md:text-xl font-bold leading-snug">
              Biar Kendaraan Aman, Kamu Pun Tenang
            </h2>
            <p className="text-[12px] md:text-sm text-white/90 mt-1.5 leading-relaxed">
              Proteksi kendaraan kamu dari kejadian tak terduga setiap harinya
            </p>
          </div>

          {/* Ilustrasi Mobil & Perisai */}
          <div className="w-20 h-20 rounded-2xl bg-white/15 backdrop-blur-2xs flex items-center justify-center shrink-0">
            <img src="/images/mobil.png" alt="Asuransi Kendaraan" className="w-16 h-16 object-contain" />
          </div>
        </div>
      </section>

      {/* Form 6 Dropdown Kendaraan */}
      <form
        onSubmit={handleSubmit}
        className="flex-1 max-w-3xl w-full mx-auto px-4 md:px-6 py-5 flex flex-col justify-between"
      >
        <div className="space-y-3.5">
          <p className="text-[13.5px] font-medium text-gray-900 mb-1">
            Cek produk asuransi terbaik untuk kendaraan kamu!
          </p>

          <VehicleSelectField
            label="Jenis Kendaraan"
            value={vehicleData.jenis}
            options={VEHICLE_FORM_OPTIONS.jenis}
            onChange={(val) => {
              setVehicleData({ ...vehicleData, jenis: val });
              setErrorMsg('');
            }}
          />

          <VehicleSelectField
            label="Plat Kendaraan"
            value={vehicleData.plat}
            options={VEHICLE_FORM_OPTIONS.plat}
            onChange={(val) => {
              setVehicleData({ ...vehicleData, plat: val });
              setErrorMsg('');
            }}
          />

          <VehicleSelectField
            label="Merk Kendaraan"
            value={vehicleData.merk}
            options={VEHICLE_FORM_OPTIONS.merk}
            onChange={(val) => {
              setVehicleData({
                ...vehicleData,
                merk: val,
                model: '',
                tipe: '',
              });
              setErrorMsg('');
            }}
          />

          <VehicleSelectField
            label="Model Kendaraan"
            value={vehicleData.model}
            options={modelOptions}
            placeholder={
              vehicleData.merk ? 'Pilih Model Kendaraan' : 'Pilih Merk dahulu'
            }
            disabled={!vehicleData.merk}
            onChange={(val) => {
              setVehicleData({
                ...vehicleData,
                model: val,
                tipe: '',
              });
              setErrorMsg('');
            }}
          />

          <VehicleSelectField
            label="Tipe Kendaraan"
            value={vehicleData.tipe}
            options={tipeOptions}
            placeholder={
              vehicleData.model ? 'Pilih Tipe Kendaraan' : 'Pilih Model dahulu'
            }
            disabled={!vehicleData.model}
            onChange={(val) => {
              setVehicleData({ ...vehicleData, tipe: val });
              setErrorMsg('');
            }}
          />

          <VehicleSelectField
            label="Tahun Kendaraan"
            value={vehicleData.tahun}
            options={VEHICLE_FORM_OPTIONS.tahun}
            onChange={(val) => {
              setVehicleData({ ...vehicleData, tahun: val });
              setErrorMsg('');
            }}
          />

          {errorMsg && (
            <p className="text-[12px] text-[#D32F2F] font-medium pt-1">
              {errorMsg}
            </p>
          )}
        </div>

        {/* Tombol Kuning Bawah */}
        <div className="pt-8 pb-4">
          <button
            type="submit"
            className="w-full h-[48px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[15px] transition cursor-pointer"
          >
            Cari Produk Asuransi
          </button>
        </div>
      </form>
    </div>
  );
}

function VehicleSelectField({
  label,
  value,
  options,
  onChange,
  placeholder,
  disabled = false,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
  placeholder?: string;
  disabled?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full text-left bg-white rounded-xl px-4 h-[54px] border transition-all flex items-center justify-between ${
          disabled
            ? 'border-gray-200 opacity-75 cursor-not-allowed'
            : isOpen
            ? 'border-[#D81B60] ring-2 ring-[#D81B60]/15 cursor-pointer'
            : 'border-gray-200 hover:border-gray-300 cursor-pointer'
        }`}
      >
        <div className="min-w-0 pr-2">
          {value ? (
            <>
              <span className="block text-[10.5px] text-gray-400 leading-none mb-1">
                {label}
              </span>
              <span className="block text-[13.5px] font-medium text-gray-900 truncate">
                {value}
              </span>
            </>
          ) : (
            <span className="block text-[13.5px] text-gray-500 truncate">
              {placeholder || label}
            </span>
          )}
        </div>
        <ChevronDown
          size={18}
          className={`shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#D81B60]' : 'text-gray-700'
          }`}
        />
      </button>

      {isOpen && options.length > 0 && (
        <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.09)] border border-gray-100 py-1.5 z-40 max-h-56 overflow-y-auto">
          {options.map((opt) => {
            const isSelected = value === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onChange(opt);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-2.5 text-left text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#FCEBF3] text-[#D81B60] font-semibold'
                    : 'text-gray-700 hover:bg-gray-50 font-medium'
                }`}
              >
                <span className="truncate pr-2">{opt}</span>
                {isSelected && (
                  <Check
                    size={15}
                    className="text-[#D81B60] shrink-0"
                    strokeWidth={2.5}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
