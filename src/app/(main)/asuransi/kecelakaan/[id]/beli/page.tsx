'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Check,
  Copy,
} from 'lucide-react';
import { ACCIDENT_PRODUCTS, formatRupiah } from '@/lib/mockAccidentProducts';
import CustomDatePickerField from '@/components/CustomDatePickerField';

function formatNumberOnly(amount: number): string {
  return amount.toLocaleString('id-ID');
}

const BANK_OPTIONS = [
  { id: 'BCA', name: 'BCA', color: 'text-[#00529C]', label: 'BCA' },
  { id: 'BNI', name: 'BNI', color: 'text-[#006677]', label: 'BNI' },
  { id: 'BRI', name: 'BRI', color: 'text-[#00529C]', label: 'BRI' },
  { id: 'MANDIRI', name: 'MANDIRI', color: 'text-[#003D79]', label: 'mandiri' },
];

function BeliAsuransiKecelakaanContent() {
  const params = useParams();
  const router = useRouter();

  const product =
    ACCIDENT_PRODUCTS.find((p) => p.id === params.id) || ACCIDENT_PRODUCTS[0];

  const [step, setStep] = useState<
    | 'tertanggung'
    | 'ahli_waris'
    | 'konfirmasi'
    | 'detail_polis'
    | 'pilih_metode'
    | 'pembayaran'
  >('tertanggung');

  // Form Data Tertanggung
  const [formData, setFormData] = useState({
    nama: '',
    nik: '',
    telepon: '',
    email: '',
    tanggalLahir: '',
    jenisKelamin: '',
    provinsi: '',
    kota: '',
    kecamatan: '',
    alamat: '',
  });
  const [dateError, setDateError] = useState('');

  // Form Ahli Waris
  const [heirData, setHeirData] = useState({
    nama: '',
    hubungan: '',
  });
  const [heirError, setHeirError] = useState('');

  // Konfirmasi & Pembayaran
  const [paymentMethod, setPaymentMethod] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [copiedVa, setCopiedVa] = useState(false);

  // Accordion pada halaman Detail Polis
  const [openPolisSections, setOpenPolisSections] = useState({
    info: true,
    tertanggung: true,
    ahliWaris: true,
  });

  const platformFee = 0;
  const totalPayment = product.price + platformFee;
  const vaNumber = '4958321312783592';

  const formatDisplayDate = (isoDate: string) => {
    if (!isoDate) return '-';
    const [year, month, day] = isoDate.split('-');
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
    ];
    return `${day} ${months[Number(month) - 1] || month} ${year}`;
  };

  const handleCopyVa = () => {
    navigator.clipboard?.writeText(vaNumber);
    setCopiedVa(true);
    setTimeout(() => setCopiedVa(false), 2000);
  };

  /* ==========================================================================
   * STEP 1: FORM PENDAFTARAN (DATA TERTANGGUNG)
   * ======================================================================== */
  if (step === 'tertanggung') {
    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col">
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
              Form Pendaftaran
            </h1>
          </div>
        </header>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!formData.tanggalLahir) {
              setDateError('Silakan pilih tanggal lahir');
              return;
            }
            setDateError('');
            setStep('ahli_waris');
          }}
          className="flex-1 max-w-3xl w-full mx-auto px-4 md:px-6 py-4 flex flex-col justify-between"
        >
          <div className="space-y-3">
            <h2 className="text-[14px] font-semibold text-gray-900 mb-1">
              Lengkapi data diri Anda
            </h2>

            <FloatingInput
              label="Nama Lengkap"
              value={formData.nama}
              onChange={(v) => setFormData({ ...formData, nama: v })}
              required
            />
            <FloatingInput
              label="NIK e-KTP"
              inputMode="numeric"
              value={formData.nik}
              onChange={(v) =>
                setFormData({ ...formData, nik: v.replace(/\D/g, '') })
              }
              required
            />
            <FloatingInput
              label="Nomor Telepon"
              type="tel"
              inputMode="numeric"
              value={formData.telepon}
              onChange={(v) =>
                setFormData({ ...formData, telepon: v.replace(/\D/g, '') })
              }
              required
            />
            <FloatingInput
              label="Email"
              type="email"
              value={formData.email}
              onChange={(v) => setFormData({ ...formData, email: v })}
              required
            />

            {/* Custom Date Picker */}
            <CustomDatePickerField
              label="Tanggal Lahir"
              value={formData.tanggalLahir}
              onChange={(val) => {
                setFormData({ ...formData, tanggalLahir: val });
                setDateError('');
              }}
              helperText="*Usia 17-65 tahun"
              error={dateError}
              minYearOffset={17}
              maxYearOffset={65}
              required
            />

            <FloatingSelectField
              label="Jenis Kelamin"
              value={formData.jenisKelamin}
              options={['Laki-laki', 'Perempuan']}
              onChange={(v) => setFormData({ ...formData, jenisKelamin: v })}
              required
            />

            <h2 className="text-[14px] font-semibold text-gray-900 pt-2">
              Alamat Peserta
            </h2>

            <FloatingSelectField
              label="Provinsi"
              value={formData.provinsi}
              options={['DKI Jakarta', 'Jawa Barat', 'Jawa Tengah', 'Banten']}
              onChange={(v) => setFormData({ ...formData, provinsi: v })}
              required
            />
            <FloatingSelectField
              label="Kota/Kab"
              value={formData.kota}
              options={[
                'Jakarta Pusat',
                'Jakarta Selatan',
                'Bandung',
                'Semarang',
              ]}
              onChange={(v) => setFormData({ ...formData, kota: v })}
              required
            />
            <FloatingSelectField
              label="Kecamatan"
              value={formData.kecamatan}
              options={['Senen', 'Sawah Besar', 'Menteng', 'Gambir']}
              onChange={(v) => setFormData({ ...formData, kecamatan: v })}
              required
            />

            <div className="bg-white rounded-xl px-4 py-3.5 border border-gray-200 focus-within:border-[#D81B60] transition-colors">
              {formData.alamat && (
                <label className="block text-[10.5px] text-gray-400 mb-1">
                  Alamat tempat tinggal<span className="text-[#D32F2F]">*</span>
                </label>
              )}
              <textarea
                rows={3}
                value={formData.alamat}
                onChange={(e) =>
                  setFormData({ ...formData, alamat: e.target.value })
                }
                placeholder="Alamat tempat tinggal*"
                required
                className="w-full text-[13.5px] font-medium text-gray-900 placeholder:text-gray-500 placeholder:font-normal focus:outline-none resize-none"
              />
            </div>
          </div>

          <div className="pt-8 pb-4">
            <button
              type="submit"
              className="w-full h-[48px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14.5px] transition cursor-pointer"
            >
              Lanjutkan
            </button>
          </div>
        </form>
      </div>
    );
  }

  /* ==========================================================================
   * STEP 2: FORM AHLI WARIS
   * ======================================================================== */
  if (step === 'ahli_waris') {
    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col">
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStep('tertanggung')}
              className="p-1 -ml-1 text-gray-800 hover:opacity-75 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-[16px] font-bold text-gray-900">
              Form Ahli Waris
            </h1>
          </div>
        </header>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!heirData.hubungan) {
              setHeirError('Silakan pilih hubungan dengan tertanggung');
              return;
            }
            setHeirError('');
            setStep('konfirmasi');
          }}
          className="flex-1 max-w-3xl w-full mx-auto px-4 md:px-6 py-4 flex flex-col justify-between"
        >
          <div className="space-y-3">
            <h2 className="text-[14px] font-semibold text-gray-900 mb-1">
              Lengkapi data diri Ahli Waris
            </h2>

            <FloatingInput
              label="Nama Lengkap Ahli Waris"
              value={heirData.nama}
              onChange={(v) => setHeirData({ ...heirData, nama: v })}
              required
            />

            <FloatingSelectField
              label="Hubungan dengan Tertanggung"
              value={heirData.hubungan}
              options={['Orang tua', 'Pasangan', 'Anak', 'Saudara Kandung']}
              onChange={(v) => {
                setHeirData({ ...heirData, hubungan: v });
                setHeirError('');
              }}
              error={heirError}
              required
            />
          </div>

          <div className="pt-6 pb-4">
            <button
              type="submit"
              className="w-full h-[48px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14.5px] transition cursor-pointer"
            >
              Lanjutkan
            </button>
          </div>
        </form>
      </div>
    );
  }

  /* ==========================================================================
   * STEP 3B: HALAMAN FULL-SCREEN DETAIL POLIS
   * ======================================================================== */
  if (step === 'detail_polis') {
    const fullAddress = [
      formData.alamat,
      formData.kecamatan,
      formData.kota,
      formData.provinsi,
    ]
      .filter(Boolean)
      .join(', ');

    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col pb-10">
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStep('konfirmasi')}
              className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-[16px] font-bold text-gray-900">
              Detail Polis
            </h1>
          </div>
        </header>

        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 space-y-3">
          <AccordionCard
            title="Informasi Polis"
            isOpen={openPolisSections.info}
            onToggle={() =>
              setOpenPolisSections((p) => ({ ...p, info: !p.info }))
            }
          >
            <Row label="Nama Produk" value={product.name} />
            <Row label="Tipe Asuransi" value="Kecelakaan" />
            <Row label="Periode Perlindungan" value={product.period} />
            <Row label="Premi" value={formatRupiah(product.price)} />
          </AccordionCard>

          <AccordionCard
            title="Data Tertanggung"
            isOpen={openPolisSections.tertanggung}
            onToggle={() =>
              setOpenPolisSections((p) => ({
                ...p,
                tertanggung: !p.tertanggung,
              }))
            }
          >
            <Row label="Nama Tertanggung" value={formData.nama || '-'} />
            <Row label="NIK e-KTP" value={formData.nik || '-'} />
            <Row label="Nomor Telepon" value={formData.telepon || '-'} />
            <Row label="Email" value={formData.email || '-'} />
            <Row
              label="Tanggal Lahir"
              value={formatDisplayDate(formData.tanggalLahir)}
            />
            <Row label="Jenis Kelamin" value={formData.jenisKelamin || '-'} />
            <Row label="Alamat tempat tinggal" value={fullAddress || '-'} />
          </AccordionCard>

          <AccordionCard
            title="Data Ahli Waris"
            isOpen={openPolisSections.ahliWaris}
            onToggle={() =>
              setOpenPolisSections((p) => ({
                ...p,
                ahliWaris: !p.ahliWaris,
              }))
            }
          >
            <Row label="Nama Ahli Waris" value={heirData.nama || '-'} />
            <Row
              label="Hubungan dengan Tertanggung"
              value={heirData.hubungan || '-'}
            />
          </AccordionCard>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * STEP 3C: HALAMAN FULL-SCREEN PILIH METODE PEMBAYARAN
   * ======================================================================== */
  if (step === 'pilih_metode') {
    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col">
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStep('konfirmasi')}
              className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-[16px] font-bold text-gray-900">
              Pilih Metode Pembayaran
            </h1>
          </div>
        </header>

        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-5 space-y-5">
          <div>
            <h2 className="text-[13.5px] font-bold text-gray-900 mb-2.5">
              QRIS
            </h2>
            <button
              type="button"
              onClick={() => {
                setPaymentMethod('QRIS');
                setStep('konfirmasi');
              }}
              className="w-full bg-white hover:bg-gray-50 rounded-2xl px-4 py-3.5 shadow-2xs border border-gray-100 flex items-center justify-between transition cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <span className="font-black text-[15px] tracking-tighter text-gray-900 border-2 border-gray-900 px-1.5 py-0.5 leading-none">
                  QRIS
                </span>
                <span className="text-[13.5px] font-medium text-gray-900">
                  QRIS
                </span>
              </div>
              <ChevronRight size={18} className="text-gray-700" />
            </button>
          </div>

          <div>
            <h2 className="text-[13.5px] font-bold text-gray-900 mb-2.5">
              Transfer Bank
            </h2>
            <div className="space-y-2.5">
              {BANK_OPTIONS.map((bank) => (
                <button
                  key={bank.id}
                  type="button"
                  onClick={() => {
                    setPaymentMethod(bank.name);
                    setStep('konfirmasi');
                  }}
                  className="w-full bg-white hover:bg-gray-50 rounded-2xl px-4 py-3.5 shadow-2xs border border-gray-100 flex items-center justify-between transition cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`${bank.color} text-[14px] font-black italic tracking-tight min-w-[64px] text-left`}
                    >
                      {bank.label}
                    </span>
                    <span className="text-[13.5px] font-medium text-gray-900">
                      {bank.name}
                    </span>
                  </div>
                  <ChevronRight size={18} className="text-gray-700" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * STEP 4: HALAMAN PEMBAYARAN QRIS / TRANSFER BANK
   * ======================================================================== */
  if (step === 'pembayaran') {
    const isQris = paymentMethod === 'QRIS';
    const selectedBank = BANK_OPTIONS.find((b) => b.name === paymentMethod);

    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col">
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-md mx-auto px-4 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStep('konfirmasi')}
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
                10 November 2025 – 17:00 WIB
              </p>
            </div>

            {isQris ? (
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
                  {formatRupiah(totalPayment)}
                </p>
              </div>
            ) : (
              <div className="px-5 py-6">
                <div className="flex flex-col items-center text-center pb-5 border-b border-gray-100">
                  <p className="text-[12.5px] font-medium text-gray-800 mb-2">
                    Nomor Virtual Account
                  </p>
                  <p className="text-[18px] font-bold text-gray-900 tracking-wide mb-3">
                    {vaNumber}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyVa}
                    className="inline-flex items-center gap-1.5 bg-[#FCEBF3] hover:bg-[#f9dce9] text-[#D81B60] text-[12px] font-semibold px-3.5 py-1.5 rounded-lg transition cursor-pointer"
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

                  {selectedBank && (
                    <span
                      className={`${selectedBank.color} text-[18px] font-black italic tracking-tight`}
                    >
                      {selectedBank.label}
                    </span>
                  )}
                </div>

                <div className="pt-4">
                  <p className="text-[12px] text-gray-600">Total Tagihan</p>
                  <p className="text-[17.5px] font-bold text-gray-900 mt-1">
                    {formatRupiah(totalPayment)}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-6 pb-2">
            {isQris ? (
              <>
                <button
                  type="button"
                  onClick={() => alert('QRIS berhasil diunduh!')}
                  className="w-full h-[46px] rounded-xl bg-white hover:bg-[#FFF9F0] border border-[#F5A623] text-[#F5A623] font-semibold text-[14px] transition cursor-pointer"
                >
                  Unduh QRIS
                </button>
                <button
                  type="button"
                  onClick={() => router.push('/transaksi')}
                  className="w-full h-[46px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] transition cursor-pointer"
                >
                  Lihat Transaksi Saya
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => router.push('/transaksi')}
                className="w-full h-[46px] rounded-xl bg-white hover:bg-[#FFF9F0] border border-[#F5A623] text-[#F5A623] font-semibold text-[14px] transition cursor-pointer"
              >
                Lihat Transaksi Saya
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * STEP 3A: KONFIRMASI PEMBELIAN ASURANSI
   * ======================================================================== */
  const canProceed = agreed && paymentMethod !== '';

  return (
    <div className="min-h-dvh bg-[#F7F7F7] flex flex-col justify-between">
      <div>
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStep('ahli_waris')}
              className="p-1 -ml-1 text-gray-800 hover:opacity-75 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-[16px] font-bold text-gray-900">
              Konfirmasi Pembelian Asuransi
            </h1>
          </div>
        </header>

        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 space-y-3.5">
          <div
            className="rounded-2xl p-4 text-white flex items-center justify-between gap-3 shadow-xs"
            style={{
              background:
                'linear-gradient(135deg, #830958 0%, #B81260 100%)',
            }}
          >
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-xl p-2 w-14 h-11 flex items-center justify-center shrink-0">
                <img
                  src={product.logo}
                  alt={product.name}
                  className="max-h-8 object-contain"
                />
              </div>
              <div>
                <h2 className="text-[15px] font-bold">{product.name}</h2>
                <p className="text-[13px] font-medium text-white/95 mt-0.5">
                  {formatRupiah(product.price)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep('detail_polis')}
              className="bg-white hover:bg-gray-50 text-[#D81B60] text-[11.5px] font-semibold px-3 py-1.5 rounded-lg transition shrink-0 cursor-pointer"
            >
              Detail Polis
            </button>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
            <h3 className="text-[13.5px] font-bold text-gray-900 mb-3">
              Rincian Pembelian
            </h3>
            <div className="space-y-2.5 text-[12.5px]">
              <Row label="Nama Produk" value={product.name} />
              <Row label="Kategori Asuransi" value="Kecelakaan" />
              <Row label="Periode Perlindungan" value={product.period} />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
            <h3 className="text-[13.5px] font-bold text-gray-900 mb-3">
              Rincian Pembayaran
            </h3>
            <div className="space-y-2.5 text-[12.5px]">
              <div className="grid grid-cols-[1fr_auto_85px] items-center">
                <span className="text-gray-500">Total Premi</span>
                <span className="text-gray-400">Rp</span>
                <span className="font-semibold text-gray-900 text-right">
                  {formatNumberOnly(product.price)}
                </span>
              </div>

              <div className="grid grid-cols-[1fr_auto_85px] items-center pb-3 border-b border-gray-100">
                <span className="text-gray-500">Biaya Platform</span>
                <span className="text-gray-400">Rp</span>
                <span className="font-semibold text-gray-900 text-right">
                  {formatNumberOnly(platformFee)}
                </span>
              </div>

              <div className="grid grid-cols-[1fr_auto_85px] items-center pt-1 text-[13.5px]">
                <span className="font-bold text-gray-900">
                  Total Pembayaran
                </span>
                <span className="text-gray-400 text-[12.5px]">Rp</span>
                <span className="font-bold text-gray-900 text-right">
                  {formatNumberOnly(totalPayment)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
            <h3 className="text-[13.5px] font-bold text-gray-900 mb-2.5">
              Syarat dan Ketentuan
            </h3>
            <label className="flex items-start gap-3 text-[12px] text-gray-800 leading-relaxed cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-gray-300 accent-[#F5A623] shrink-0 cursor-pointer"
              />
              <span>
                Saya telah membaca, memahami, dan menyetujui semua{' '}
                <span className="text-[#F5A623] font-semibold">
                  Syarat dan Ketentuan Produk
                </span>{' '}
                yang berlaku.
              </span>
            </label>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-t-3xl shadow-[0_-6px_24px_rgba(0,0,0,0.06)] px-4 md:px-6 pt-4 pb-6 mt-8">
        <div className="max-w-3xl mx-auto space-y-4">
          <button
            type="button"
            onClick={() => setStep('pilih_metode')}
            className="w-full bg-[#FCEBF3] hover:bg-[#f9dce9] rounded-2xl px-4 py-3 flex items-center justify-between text-left transition cursor-pointer"
          >
            <div>
              <p className="text-[12.5px] font-bold text-gray-900">
                Bayar dengan
              </p>
              <p
                className={`text-[12px] mt-0.5 ${
                  paymentMethod
                    ? 'font-medium text-gray-800'
                    : 'text-gray-400'
                }`}
              >
                {paymentMethod || 'Pilih metode pembayaran'}
              </p>
            </div>
            <span className="w-8 h-8 rounded-lg bg-[#D81B60] text-white flex items-center justify-center shrink-0">
              <ChevronRight size={18} />
            </span>
          </button>

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[12px] text-gray-700">Total Pembayaran</p>
              <p className="text-[16px] font-bold text-gray-900 mt-0.5">
                {formatRupiah(totalPayment)}
              </p>
            </div>

            <button
              type="button"
              disabled={!canProceed}
              onClick={() => setStep('pembayaran')}
              className={`px-8 h-[46px] rounded-xl text-[14px] font-semibold text-white transition cursor-pointer ${
                canProceed
                  ? 'bg-[#F5A623] hover:bg-[#e59819]'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              Lanjut Bayar
            </button>
          </div>
        </div>
      </div>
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

function FloatingInput({
  label,
  value,
  onChange,
  type = 'text',
  inputMode,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const showFloatingLabel = focused || value.length > 0;

  return (
    <div className="relative bg-white rounded-xl px-4 h-[54px] border border-gray-200 focus-within:border-[#D81B60] flex flex-col justify-center transition-colors">
      {showFloatingLabel ? (
        <label className="block text-[10.5px] text-gray-400 leading-none mb-1">
          {label}
          {required && <span className="text-[#D32F2F]">*</span>}
        </label>
      ) : (
        <span className="pointer-events-none text-[13.5px] text-gray-500">
          {label}
          {required && <span className="text-[#D32F2F]">*</span>}
        </span>
      )}

      <input
        type={type}
        inputMode={inputMode}
        value={value}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className={`w-full text-[13.5px] font-medium text-gray-900 focus:outline-none bg-transparent ${
          !showFloatingLabel ? 'absolute inset-0 px-4 opacity-0' : ''
        }`}
      />
    </div>
  );
}

function FloatingSelectField({
  label,
  value,
  options,
  onChange,
  required = false,
  error,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
  required?: boolean;
  error?: string;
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
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full text-left bg-white rounded-xl px-4 h-[54px] border transition-all flex items-center justify-between cursor-pointer ${
          isOpen
            ? 'border-[#D81B60] ring-2 ring-[#D81B60]/15'
            : error
            ? 'border-red-500'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <div className="min-w-0 pr-2">
          {value ? (
            <>
              <span className="block text-[10.5px] text-gray-400 leading-none mb-1">
                {label}
                {required && <span className="text-[#D32F2F]">*</span>}
              </span>
              <span className="block text-[13.5px] font-medium text-gray-900 truncate">
                {value}
              </span>
            </>
          ) : (
            <span className="block text-[13.5px] text-gray-500 truncate">
              {label}
              {required && <span className="text-[#D32F2F]">*</span>}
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

      {error && (
        <p className="text-[11px] text-red-500 mt-1 px-1">{error}</p>
      )}

      {isOpen && (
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
                <span>{opt}</span>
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

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-gray-600 shrink-0">{label}</span>
      <span className="font-semibold text-gray-900 text-right">{value}</span>
    </div>
  );
}

export default function BeliAsuransiKecelakaanPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F7F7]" />}>
      <BeliAsuransiKecelakaanContent />
    </Suspense>
  );
}