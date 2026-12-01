'use client';

import React, { useState, Suspense } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { VEHICLE_PRODUCTS, formatRupiah } from '@/lib/mockVehicleProducts';

function KonfirmasiPermohonanKendaraanContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  const product =
    VEHICLE_PRODUCTS.find((p) => p.id === params.id) || VEHICLE_PRODUCTS[0];

  const [step, setStep] = useState<'declaration' | 'summary' | 'detail_polis'>(
    'declaration'
  );
  const [agreed, setAgreed] = useState(false);
  const [modalState, setModalState] = useState<'none' | 'confirm' | 'success'>(
    'none'
  );

  // Accordion state untuk layar Detail Polis
  const [openSections, setOpenSections] = useState({
    info: true,
    perluasan: true,
    tertanggung: true,
    kendaraan: true,
  });

  // Ambil data dari query params sebelumnya
  const totalPremi =
    Number(searchParams.get('totalPremi')) || product.price;
  const periode = searchParams.get('periode') || '1 Tahun';
  const perluasanRaw = searchParams.get('perluasan');
  const perluasanList = perluasanRaw
    ? perluasanRaw.split(',')
    : ['Terorisme', 'Banjir termasuk angin topan', 'Huru hara'];

  const namaTertanggung = searchParams.get('nama') || 'Wahyu Nugroho';
  const nik = searchParams.get('nik') || '3272123654789654';
  const telepon = searchParams.get('telepon') || '081325478965';
  const email = searchParams.get('email') || 'wahyu@gmail.com';

  const jenisKendaraan = searchParams.get('jenis') || 'SEDAN';
  const merkKendaraan = searchParams.get('merk') || 'TOYOTA';
  const modelKendaraan = searchParams.get('model') || 'TOYOTA INNOVA';
  const tipeKendaraan =
    searchParams.get('tipe') || 'ALL NEW KIJANG INNOVA G 2.4 A / T DIESEL';
  const tahunKendaraan = searchParams.get('tahun') || '2023';
  const platNomor = searchParams.get('platNomor') || 'B1234DE';
  const nomorRangka = searchParams.get('nomorRangka') || 'MHJ1268172687';
  const nomorMesin = searchParams.get('nomorMesin') || '98437298372983';

  /* ==========================================================================
   * LAYAR 3: DETAIL POLIS FULL-SCREEN (DETAIL POLIS.PNG)
   * ======================================================================== */
  if (step === 'detail_polis') {
    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col pb-10">
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStep('summary')}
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
          {/* 1. Informasi Polis */}
          <AccordionCard
            title="Informasi Polis"
            isOpen={openSections.info}
            onToggle={() =>
              setOpenSections((s) => ({ ...s, info: !s.info }))
            }
          >
            <Row label="Nama Produk" value={product.name} />
            <Row label="Tipe Asuransi" value="Kendaraan" />
            <Row label="Kategori" value={product.coverageBadge} />
            <Row label="Periode Perlindungan" value={periode} />
            <Row label="Premi" value={formatRupiah(totalPremi)} />
          </AccordionCard>

          {/* 2. Perluasan Jaminan Asuransi */}
          <AccordionCard
            title="Perluasan Jaminan Asuransi"
            isOpen={openSections.perluasan}
            onToggle={() =>
              setOpenSections((s) => ({ ...s, perluasan: !s.perluasan }))
            }
          >
            <div className="space-y-2 text-[12.5px] text-gray-800">
              {perluasanList.map((item, idx) => (
                <p key={idx}>{item}</p>
              ))}
            </div>
          </AccordionCard>

          {/* 3. Data Tertanggung */}
          <AccordionCard
            title="Data Tertanggung"
            isOpen={openSections.tertanggung}
            onToggle={() =>
              setOpenSections((s) => ({ ...s, tertanggung: !s.tertanggung }))
            }
          >
            <Row label="Nama Tertanggung" value={namaTertanggung} />
            <Row label="NIK e-KTP" value={nik} />
            <Row label="Nomor Telepon" value={telepon} />
            <Row label="Email" value={email} />
            <Row label="Tanggal Lahir" value="01 Januari 1990" />
            <Row label="Jenis Kelamin" value="Laki-laki" />
            <Row
              label="Alamat tempat tinggal"
              value="Jl. Krekot No 20, Sawah Besar, Jakarta Pusat, DKI Jakarta"
            />
          </AccordionCard>

          {/* 4. Data Kendaraan */}
          <AccordionCard
            title="Data Kendaraan"
            isOpen={openSections.kendaraan}
            onToggle={() =>
              setOpenSections((s) => ({ ...s, kendaraan: !s.kendaraan }))
            }
          >
            <Row label="Jenis Kendaraan" value={jenisKendaraan} />
            <Row label="Merk Kendaraan" value={merkKendaraan} />
            <Row label="Model Kendaraan" value={modelKendaraan} />
            <Row label="Tipe Kendaraan" value={tipeKendaraan} />
            <Row label="Tahun Kendaraan" value={tahunKendaraan} />
            <Row label="Plat Nomor" value={platNomor} />
            <Row label="Nomor Rangka" value={nomorRangka} />
            <Row label="Nomor Mesin" value={nomorMesin} />
            <Row label="Jenis Penggunaan" value="PRIBADI" />
            <Row label="Kondisi Kendaraan" value="LAYAK JALAN" />
          </AccordionCard>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * LAYAR 1: PERNYATAAN & SYARAT KETENTUAN (ISI FORM.PNG & ISI FORM-1.PNG)
   * ======================================================================== */
  if (step === 'declaration') {
    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col justify-between">
        <div>
          <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
            <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center">
              <button
                type="button"
                onClick={() => router.back()}
                className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
            </div>
          </header>

          <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 space-y-3.5">
            <p className="text-[13.5px] font-medium text-gray-900">
              Yang bertanda-tangan dibawah ini, kami/saya :
            </p>

            {/* Kartu 4 Poin Pernyataan */}
            <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
              <ol className="list-decimal pl-4 space-y-2 text-[12.5px] text-gray-800 leading-relaxed">
                <li>
                  Menyatakan bahwa keterangan tersebut di atas dan keterangan
                  tertulis lainnya dibuat dengan sejujurnya dan sesuai dengan
                  keadaan sebenarnya menurut pengetahuan kami/saya atau yang
                  seharusnya kami/saya ketahui.
                </li>
                <li>
                  Menyadari bahwa Surat Permohonan Asuransi Umum ini akan
                  digunakan sebagai dasar dan merupakan bagian yang tidak
                  terpisahkan dari polis yang akan diterbitkan, oleh karenanya
                  ketidakbenaran merupakan pelanggaran atau tidak terpenuhinya
                  kewajiban penyampaian fakta material. Pelanggaran tersebut
                  mengakibatkan ditolaknya setiap klaim yang diajukan.
                </li>
                <li>
                  Mengerti bahwa pertanggungan yang diminta ini baru berlaku
                  setelah mendapat persetujuan tertulis dari Penanggung.
                </li>
                <li>
                  Menyatakan bahwa telah mendapatkan penjelasan atas produk
                  yang dibeli dari pihak Penanggung dan telah memahami serta
                  menerima syarat dan ketentuan dari produk tersebut.
                </li>
              </ol>
            </div>

            {/* Kartu Checkbox Persetujuan */}
            <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
              <label
                onClick={() => setAgreed((prev) => !prev)}
                className="flex items-start gap-3 cursor-pointer select-none"
              >
                <span
                  className={`w-5 h-5 mt-0.5 rounded flex items-center justify-center border transition shrink-0 ${
                    agreed
                      ? 'bg-[#F5A623] border-[#F5A623] text-white'
                      : 'bg-white border-gray-300'
                  }`}
                >
                  {agreed && <Check size={13} strokeWidth={3} />}
                </span>
                <span className="text-[12.5px] text-gray-800 leading-relaxed">
                  Saya telah membaca, memahami, dan menyetujui semua{' '}
                  <span className="text-[#F5A623] font-semibold">
                    Syarat dan Ketentuan
                  </span>{' '}
                  yang berlaku.
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Tombol Konfirmasi Bawah */}
        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-8 pb-6">
          <button
            type="button"
            disabled={!agreed}
            onClick={() => setStep('summary')}
            className={`w-full h-[48px] rounded-xl font-semibold text-[14.5px] text-white transition cursor-pointer ${
              agreed
                ? 'bg-[#F5A623] hover:bg-[#e59819]'
                : 'bg-[#D6D6D6] cursor-not-allowed'
            }`}
          >
            Konfirmasi
          </button>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * LAYAR 2: KONFIRMASI PERMOHONAN ASURANSI KENDARAAN (KONFIRMASI.PNG)
   * ======================================================================== */
  return (
    <div className="min-h-dvh bg-[#F7F7F7] flex flex-col justify-between">
      <div>
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStep('declaration')}
              className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-[16px] font-bold text-gray-900">
              Konfirmasi Permohonan Asuransi Kendaraan
            </h1>
          </div>
        </header>

        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 space-y-4">
          {/* Banner Produk Ungu-Magenta + Tombol Detail Polis */}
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
                  {formatRupiah(totalPremi)}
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

          {/* Kartu Rincian Pembelian */}
          <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
            <h3 className="text-[13.5px] font-bold text-gray-900 mb-3">
              Rincian Pembelian
            </h3>
            <div className="space-y-2.5 text-[12.5px]">
              <Row label="Nama Produk" value={product.name} />
              <Row label="Kategori Asuransi" value="Kendaraan" />
              <Row label="Jenis Pertanggungan" value={product.coverageBadge} />
              <Row label="Premi" value={formatRupiah(totalPremi)} />
              <Row label="Periode Perlindungan" value={periode} />
            </div>
          </div>

          {/* Catatan Info Pembayaran Setelah Disetujui */}
          <div className="flex items-start gap-3 px-1">
            <span className="w-5 h-5 rounded-full bg-[#B71C1C] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
              i
            </span>
            <p className="text-[12.5px] text-gray-800 leading-relaxed">
              Proses pembayaran asuransi dilakukan setelah Permohonan Asuransi
              Kendaraan sudah disetujui oleh Pihak Asuransi.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Tombol Kuning: Kirim Permohonan Asuransi */}
      <div className="bg-white border-t border-gray-100 px-4 md:px-6 py-4 mt-8 sticky bottom-0 z-30">
        <div className="max-w-3xl mx-auto">
          <button
            type="button"
            onClick={() => setModalState('confirm')}
            className="w-full h-[48px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14.5px] transition cursor-pointer"
          >
            Kirim Permohonan Asuransi
          </button>
        </div>
      </div>

      {/* ======================================================================
       * MODAL 1: KONFIRMASI KIRIM PERMOHONAN (KONFIRMASI-1.PNG)
       * ==================================================================== */}
      {modalState === 'confirm' && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-5">
          <div className="w-full max-w-[330px] bg-white rounded-3xl p-6 text-center shadow-xl">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-[3px] border-[#D81B60] flex items-center justify-center">
              <span className="text-[28px] font-bold text-[#F5A623] leading-none">
                i
              </span>
            </div>

            <h3 className="text-[16.5px] font-bold text-gray-900 mb-2.5">
              Kirim Permohonan Asuransi
            </h3>

            <p className="text-[12.5px] text-gray-700 leading-relaxed">
              Pastikan data/keterangan yang dilampirkan sudah sesuai dan benar.
            </p>
            <p className="text-[12.5px] text-gray-700 mt-3 mb-6">
              Lanjut kirim permohonan asuransi?
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setModalState('none')}
                className="h-[42px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[13.5px] transition cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => setModalState('success')}
                className="h-[42px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[13.5px] transition cursor-pointer"
              >
                Ya, Kirim
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================
       * MODAL 2: PERMOHONAN ASURANSI TERKIRIM (KONFIRMASI-2.PNG)
       * ==================================================================== */}
      {modalState === 'success' && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-5">
          <div className="w-full max-w-[330px] bg-white rounded-3xl p-6 text-center shadow-xl">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-[3px] border-[#D81B60] flex items-center justify-center">
              <Check size={30} className="text-[#F5A623]" strokeWidth={2.8} />
            </div>

            <h3 className="text-[16.5px] font-bold text-gray-900 mb-2.5">
              Permohonan Asuransi Terkirim
            </h3>

            <p className="text-[12.5px] text-gray-700 leading-relaxed">
              Permohonan Asuransi Kendaraan Anda akan segera kami review dan
              proses.
            </p>
            <p className="text-[12.5px] text-gray-700 mt-3 mb-6">
              Lihat status permohonan asuransi di menu{' '}
              <span className="font-bold text-gray-900">Polis Saya</span>
            </p>

            <button
              type="button"
              onClick={() => router.push('/profil/polis')}
              className="px-6 h-[42px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[13.5px] transition cursor-pointer"
            >
              Lihat Polis Saya
            </button>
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

export default function KonfirmasiPermohonanKendaraanPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F7F7]" />}>
      <KonfirmasiPermohonanKendaraanContent />
    </Suspense>
  );
}
