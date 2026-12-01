'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronDown, Check, FileX2 } from 'lucide-react';
import {
  MOCK_POLICIES,
  PolicyMainTab,
  PolicySubStatus,
} from '@/lib/mockPolicies';

const TABS: { key: PolicyMainTab; label: string; subtitle: string }[] = [
  { key: 'diajukan', label: 'Diajukan', subtitle: 'Status' },
  { key: 'aktif', label: 'Aktif', subtitle: 'Polis Aktif' },
  { key: 'kedaluwarsa', label: 'Kedaluwarsa', subtitle: 'Polis Kedaluwarsa' },
];

const STATUS_FILTERS = [
  'Semua Status',
  'Permohonan Asuransi',
  'Permohonan Diterima',
  'Permohonan Ditolak',
];

const CATEGORIES = [
  'Semua Asuransi',
  'Asuransi Kendaraan',
  'Asuransi Kecelakaan',
  'Asuransi Perjalanan',
];

export default function PolisSayaPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<PolicyMainTab>('diajukan');
  const [selectedStatus, setSelectedStatus] = useState('Semua Status');
  const [selectedCategory, setSelectedCategory] = useState('Semua Asuransi');
  const [openDropdown, setOpenDropdown] = useState<'status' | 'category' | null>(null);

  const filterBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        filterBarRef.current &&
        !filterBarRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filteredPolicies = MOCK_POLICIES.filter((p) => {
    const matchTab = p.tab === activeTab;
    const matchCategory =
      selectedCategory === 'Semua Asuransi' || p.category === selectedCategory;
    const matchStatus =
      activeTab !== 'diajukan' ||
      selectedStatus === 'Semua Status' ||
      p.status === selectedStatus;
    return matchTab && matchCategory && matchStatus;
  });

  const getStatusColor = (status: PolicySubStatus) => {
    if (status === 'Permohonan Asuransi') return 'text-[#F5A623]';
    if (status === 'Permohonan Diterima' || status === 'Aktif')
      return 'text-[#2E7D32]';
    return 'text-[#D32F2F]';
  };

  return (
    <div className="min-h-dvh bg-[#F7F7F7] pb-12">
      {/* Header Top Bar Putih */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>
          <span className="text-[15.5px] font-semibold text-gray-900">
            Kembali
          </span>
        </div>
      </header>

      {/* Banner Ungu-Magenta "Polis Saya" */}
      <section
        className="w-full py-6 px-4 md:px-6 text-white relative overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #830958 0%, #B81260 100%)',
        }}
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-[20px] md:text-2xl font-bold tracking-tight">
            Polis Saya
          </h1>
          <img
            src="/images/logo.svg"
            alt="Logo Proteksi Online"
            className="w-14 h-14 md:w-16 md:h-16 object-contain"
          />
        </div>
      </section>

      {/* Bar 3 Tab (Diajukan | Aktif | Kedaluwarsa) */}
      <div className="bg-white border-b border-gray-200 sticky top-14 z-20">
        <div className="max-w-4xl mx-auto grid grid-cols-3">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  setOpenDropdown(null);
                }}
                className={`py-3.5 text-[13px] font-semibold text-center relative transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#D81B60]'
                    : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#D81B60]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Konten Daftar Polis */}
      <div className="max-w-4xl mx-auto px-4 md:px-6 pt-4">
        {/* Baris Filter Custom Dropdown (Status & Semua Asuransi) */}
        <div
          ref={filterBarRef}
          className={`grid gap-2.5 mb-4 ${
            activeTab === 'diajukan' ? 'grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {/* Filter 1: Status (Hanya di Tab Diajukan) */}
          {activeTab === 'diajukan' && (
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === 'status' ? null : 'status'
                  )
                }
                className={`w-full bg-white border rounded-full px-4 py-2.5 text-[12.5px] font-medium flex items-center justify-between gap-2 shadow-2xs transition-all cursor-pointer ${
                  openDropdown === 'status'
                    ? 'border-[#D81B60] ring-2 ring-[#D81B60]/15 text-[#D81B60]'
                    : 'border-gray-200 text-gray-800 hover:border-gray-300'
                }`}
              >
                <span className="truncate">
                  {selectedStatus === 'Semua Status' ? 'Status' : selectedStatus}
                </span>
                <ChevronDown
                  size={16}
                  className={`shrink-0 transition-transform duration-200 ${
                    openDropdown === 'status'
                      ? 'rotate-180 text-[#D81B60]'
                      : 'text-gray-600'
                  }`}
                />
              </button>

              {openDropdown === 'status' && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.08)] border border-gray-100 py-1.5 z-30">
                  {STATUS_FILTERS.map((st) => {
                    const isSelected = selectedStatus === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          setSelectedStatus(st);
                          setOpenDropdown(null);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-[12px] flex items-center justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FCEBF3] text-[#D81B60] font-semibold'
                            : 'text-gray-700 hover:bg-gray-50 font-medium'
                        }`}
                      >
                        <span>{st}</span>
                        {isSelected && (
                          <Check
                            size={14}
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
          )}

          {/* Filter 2: Semua Asuransi */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === 'category' ? null : 'category'
                )
              }
              className={`w-full bg-white border rounded-full px-4 py-2.5 text-[12.5px] font-medium flex items-center justify-between gap-2 shadow-2xs transition-all cursor-pointer ${
                openDropdown === 'category'
                  ? 'border-[#D81B60] ring-2 ring-[#D81B60]/15 text-[#D81B60]'
                  : 'border-gray-200 text-gray-800 hover:border-gray-300'
              }`}
            >
              <span className="truncate">{selectedCategory}</span>
              <ChevronDown
                size={16}
                className={`shrink-0 transition-transform duration-200 ${
                  openDropdown === 'category'
                    ? 'rotate-180 text-[#D81B60]'
                    : 'text-gray-600'
                }`}
              />
            </button>

            {openDropdown === 'category' && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.08)] border border-gray-100 py-1.5 z-30">
                {CATEGORIES.map((category) => {
                  const isSelected = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category);
                        setOpenDropdown(null);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-[12px] flex items-center justify-between transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#FCEBF3] text-[#D81B60] font-semibold'
                          : 'text-gray-700 hover:bg-gray-50 font-medium'
                      }`}
                    >
                      <span>{category}</span>
                      {isSelected && (
                        <Check
                          size={14}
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
        </div>

        {/* Kartu Daftar Polis atau Empty State */}
        {filteredPolicies.length === 0 ? (
          <div className="py-24 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-gray-200/70 text-gray-400 flex items-center justify-center mb-3">
              <FileX2 size={32} />
            </div>
            <p className="text-[13px] font-medium text-gray-400">
              Tidak ada polis
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filteredPolicies.map((pol) => (
              <Link
                key={pol.id}
                href={`/profil/polis/${pol.id}`}
                className="block bg-white rounded-2xl p-4 shadow-2xs border border-gray-100 hover:border-gray-200 transition"
              >
                {/* Badge Kategori di Atas Logo */}
                <div className="mb-3">
                  <span className="inline-block bg-[#FFF3DF] text-[#F5A623] text-[11px] font-semibold px-3 py-1 rounded-full">
                    {pol.category}
                  </span>
                </div>

                {/* Baris Logo Mitra & Nama Produk */}
                <div className="flex items-center gap-3.5 pb-3.5 border-b border-gray-100">
                  <div className="w-14 h-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center p-1.5 shrink-0">
                    <img
                      src={pol.providerLogo}
                      alt={pol.productName}
                      className="max-h-7 max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-gray-900 truncate">
                      {pol.productName}
                    </h3>
                    <p className="text-[12px] text-gray-600 mt-0.5">
                      Periode Perlindungan :{' '}
                      <span className="font-bold text-gray-900">
                        {pol.period}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Baris Status Polis & Berlaku Sampai */}
                <div className="pt-3 flex items-center justify-between text-[12px]">
                  <div>
                    <p className="text-gray-500">Status Polis</p>
                    <p
                      className={`font-bold mt-0.5 ${getStatusColor(
                        pol.status
                      )}`}
                    >
                      {pol.status}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-500">Berlaku sampai</p>
                    <p className="font-bold text-gray-900 mt-0.5">
                      {pol.validUntil}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}