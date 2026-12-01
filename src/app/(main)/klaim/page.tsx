'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  CloudUpload,
  Download,
  FileText,
  ImagePlus,
  Plus,
  ScanLine,
  Trash2,
  Wrench,
  Receipt,
  ClipboardCheck,
  Zap,
  X,
} from 'lucide-react';
import { MOCK_POLICIES, PolicyItem } from '@/lib/mockPolicies';
import { formatRupiah } from '@/lib/mockAccidentProducts';

type ClaimTab = 'diproses' | 'selesai' | 'batal';

interface ClaimListItem {
  id: string;
  tab: ClaimTab;
  policyId: string;
  productName: string;
  provider: string;
  providerLogo: string;
  categoryLabel: string;
  period: string;
  claimStatus: string;
  submittedDate: string;
}

const INITIAL_CLAIM_LIST: ClaimListItem[] = [
  {
    id: 'clm-01',
    tab: 'diproses',
    policyId: 'pol-004',
    productName: 'Otomate Solitaire',
    provider: 'ACA Asuransi',
    providerLogo: '/images/aca.png',
    categoryLabel: 'Asuransi Kendaraan',
    period: '1 Tahun',
    claimStatus: 'Pengajuan Klaim',
    submittedDate: '6 Agustus 2026',
  },
  {
    id: 'clm-02',
    tab: 'diproses',
    policyId: 'pol-005',
    productName: 'ACATravelling',
    provider: 'ACA Asuransi',
    providerLogo: '/images/aca.png',
    categoryLabel: 'Asuransi Perjalanan',
    period: '5 Hari',
    claimStatus: 'Pengajuan Klaim',
    submittedDate: '31 November 2025',
  },
];

const BENEFITS_BY_CATEGORY: Record<string, string[]> = {
  'Asuransi Kecelakaan': [
    'Meninggal dunia karena kecelakaan lalu lintas dan non lalu lintas',
    'Meninggal dunia bukan karena kecelakaan lalu lintas dan non lalu lintas',
    'Cacat Tetap total karena kecelakaan lalu lintas dan non lalu lintas',
    'Biaya perawatan atau pengobatan akibat kecelakaan lalu lintas',
  ],
  'Asuransi Kendaraan': [
    'Kerusakan Sebagian pada Kendaraan',
    'Kerusakan Sebagian Kendaraan dan Tuntutan dari Pihak ketiga',
    'Kehilangan Sebagian pada Kendaraan',
    'Kehilangan Total Kendaraan',
    'Kerusakan Total Kendaraan',
  ],
  'Asuransi Perjalanan': [
    'Biaya perawatan medis darurat selama perjalanan',
    'Pembatalan atau penundaan jadwal perjalanan',
    'Kehilangan atau kerusakan bagasi dan barang pribadi',
    'Meninggal dunia atau cacat tetap akibat kecelakaan perjalanan',
  ],
};

const LOSS_CAUSES = [
  'Gempa Bumi/Tsunami',
  'Banjir Termasuk Angin Topan',
  'Kecelakaan',
  'Pencurian',
];

const OTHER_IMPACTS = [
  'TJHPK (Tanggung Jawab Hukum Pihak Ketiga)',
  'Kecelakaan Diri',
  'Kecelakaan Penumpang',
  'Tidak Ada',
];

const REPLACEMENT_METHODS = [
  {
    id: 'Perbaikan Kendaraan',
    title: 'Perbaikan Kendaraan',
    subtitle: 'Perbaikan oleh bengkel rekanan/non rekanan',
    icon: 'wrench' as const,
  },
  {
    id: 'Reimbursement',
    title: 'Reimbursement',
    subtitle: 'Penggantian biaya perbaikan kendaraan',
    icon: 'receipt' as const,
  },
  {
    id: 'Penggantian Total',
    title: 'Penggantian Total',
    subtitle: 'Untuk kehilangan total atau kerusakan >75%',
    icon: 'total' as const,
  },
];

interface RequiredDocConfig {
  key: string;
  title: string;
  uploadTitle?: string;
  subtitle?: string;
  inputType?: 'camera' | 'file_upload';
  templateLabel?: string;
  isRadioGroup?: boolean;
  radioPrompt?: string;
  radioOptions?: string[];
}

const BANK_OPTIONS = [
  'BCA',
  'BNI',
  'BRI',
  'Mandiri',
  'CIMB Niaga',
  'Bank Permata',
  'BSI',
];

const HEIR_RELATION_OPTIONS = [
  'Orang tua',
  'Suami / Istri',
  'Anak',
  'Saudara Kandung',
];

function getRequiredDocsForBenefit(
  category: string,
  benefit: string
): RequiredDocConfig[] {
  const lower = benefit.toLowerCase();

  if (category === 'Asuransi Kendaraan') {
    if (lower.includes('kerusakan total')) {
      return [
        {
          key: 'ktp_tertanggung',
          title: 'E-KTP Tertanggung',
          inputType: 'camera',
        },
        { key: 'stnk', title: 'STNK', inputType: 'camera' },
        {
          key: 'sim_pengemudi',
          title: 'SIM Pengemudi',
          inputType: 'camera',
        },
        {
          key: 'surat_kepolisian',
          title: 'Surat dari Kepolisian Setempat',
          inputType: 'camera',
        },
        {
          key: 'surat_kaditrese_polda',
          title: 'Surat Kaditrese Polda',
          inputType: 'camera',
        },
        {
          key: 'faktur_pembelian',
          title: 'Faktur Pembelian',
          inputType: 'camera',
        },
        {
          key: 'sertifikat_kendaraan',
          title: 'Sertifikat Kendaraan',
          inputType: 'camera',
        },
        {
          key: 'dokumen_kir',
          title: 'Dokumen KIR (untuk kendaraan yang wajib KIR)',
          inputType: 'camera',
        },
        {
          key: 'buku_bpkb',
          title: 'Buku BPKB',
          inputType: 'camera',
        },
        {
          key: 'surat_blokir_polda',
          title: 'Surat Blokir Polda',
          inputType: 'camera',
        },
        {
          key: 'lkkb',
          title: 'Laporan Kerugian Kendaraan Bermotor (LKKB)',
          inputType: 'file_upload',
          templateLabel: 'Unduh Formulir',
        },
        {
          key: 'surat_subrogasi',
          title: 'Surat Subrogasi',
          inputType: 'file_upload',
          templateLabel: 'Unduh Formulir',
        },
        {
          key: 'surat_ctl',
          title: 'Surat Pernyataan CTL (Constructive Total Lost)',
          uploadTitle: 'Surat Pernyataan Constructive Total Loss (CTL)',
          inputType: 'file_upload',
          templateLabel: 'Unduh Formulir',
        },
        {
          key: 'surat_pengalihan_hak',
          title: 'Surat Pengalihan Hak (apabila kendaraan atas nama perusahaan)',
          inputType: 'file_upload',
          templateLabel: 'Unduh Formulir',
        },
      ];
    }

    if (lower.includes('kehilangan total')) {
      return [
        {
          key: 'ktp_tertanggung',
          title: 'E-KTP Tertanggung',
          inputType: 'camera',
        },
        { key: 'stnk', title: 'STNK', inputType: 'camera' },
        {
          key: 'sim_pengemudi',
          title: 'SIM Pengemudi',
          inputType: 'camera',
        },
        {
          key: 'surat_kepolisian',
          title: 'Surat dari Kepolisian Setempat',
          inputType: 'camera',
        },
        {
          key: 'surat_kaditrese_polda',
          title: 'Surat Kaditrese Polda',
          inputType: 'camera',
        },
        {
          key: 'faktur_pembelian',
          title: 'Faktur Pembelian',
          inputType: 'camera',
        },
        {
          key: 'sertifikat_kendaraan',
          title: 'Sertifikat Kendaraan',
          inputType: 'camera',
        },
        {
          key: 'dokumen_kir',
          title: 'Dokumen KIR (untuk kendaraan yang wajib KIR)',
          inputType: 'camera',
        },
        {
          key: 'buku_bpkb',
          title: 'Buku BPKB',
          uploadTitle: 'Buku BPKB (Informasi dalam buku harus terlihat jelas)',
          inputType: 'camera',
        },
        {
          key: 'surat_blokir_polda',
          title: 'Surat Blokir Polda',
          inputType: 'camera',
        },
        {
          key: 'lkkb',
          title: 'Laporan Kerugian Kendaraan Bermotor (LKKB)',
          inputType: 'file_upload',
          templateLabel: 'Unduh Formulir',
        },
        {
          key: 'surat_subrogasi',
          title: 'Surat Subrogasi',
          inputType: 'file_upload',
          templateLabel: 'Unduh Formulir',
        },
        {
          key: 'surat_pengalihan_hak',
          title: 'Surat Pengalihan Hak (apabila kendaraan atas nama perusahaan)',
          inputType: 'file_upload',
          templateLabel: 'Unduh Formulir',
        },
      ];
    }

    if (lower.includes('pihak ketiga')) {
      return [
        {
          key: 'ktp_tertanggung',
          title: 'E-KTP Tertanggung',
          inputType: 'camera',
        },
        { key: 'stnk', title: 'STNK', inputType: 'camera' },
        {
          key: 'sim_pengemudi',
          title: 'SIM Pengemudi',
          inputType: 'camera',
        },
        {
          key: 'nomor_rangka',
          title: 'Nomor Rangka Kendaraan',
          inputType: 'camera',
        },
        {
          key: 'ktp_pihak_3',
          title: 'E-KTP Pihak ke 3',
          inputType: 'camera',
        },
        {
          key: 'stnk_pihak_3',
          title: 'STNK Pihak ke 3',
          inputType: 'camera',
        },
        {
          key: 'lkkb',
          title: 'Laporan Kerugian Kendaraan Bermotor (LKKB)',
          inputType: 'file_upload',
          templateLabel: 'Unduh Formulir',
        },
        {
          key: 'surat_musyawarah',
          title: 'Surat Musyawarah',
          inputType: 'file_upload',
          templateLabel: 'Unduh Formulir',
        },
        {
          key: 'surat_tuntutan_pihak_3',
          title: 'Surat Pernyataan dan Tuntutan Pihak ke 3',
          inputType: 'file_upload',
          templateLabel: 'Unduh Formulir',
        },
      ];
    }

    if (lower.includes('kehilangan sebagian pada kendaraan')) {
      return [
        {
          key: 'ktp_tertanggung',
          title: 'E-KTP Tertanggung',
          inputType: 'camera',
        },
        { key: 'stnk', title: 'STNK', inputType: 'camera' },
        {
          key: 'sim_pengemudi',
          title: 'SIM Pengemudi',
          inputType: 'camera',
        },
        {
          key: 'nomor_rangka',
          title: 'Nomor Rangka Kendaraan',
          inputType: 'camera',
        },
        {
          key: 'surat_kepolisian',
          title: 'Surat dari Kepolisian Setempat',
          inputType: 'camera',
        },
        {
          key: 'lkkb',
          title: 'Laporan Kerugian Kendaraan Bermotor (LKKB)',
          inputType: 'file_upload',
          templateLabel: 'Unduh Formulir',
        },
      ];
    }

    if (lower.includes('kerusakan sebagian pada kendaraan')) {
      return [
        {
          key: 'ktp_tertanggung',
          title: 'E-KTP Tertanggung',
          inputType: 'camera',
        },
        { key: 'stnk', title: 'STNK', inputType: 'camera' },
        {
          key: 'sim_pengemudi',
          title: 'SIM Pengemudi',
          inputType: 'camera',
        },
        {
          key: 'nomor_rangka',
          title: 'Nomor Rangka Kendaraan',
          inputType: 'camera',
        },
        {
          key: 'lkkb',
          title: 'Laporan Kerugian Kendaraan Bermotor (LKKB)',
          inputType: 'file_upload',
          templateLabel: 'Unduh Template LKKB',
        },
      ];
    }

    return [
      {
        key: 'ktp_tertanggung',
        title: 'E-KTP Tertanggung',
        inputType: 'camera',
      },
      {
        key: 'sim_pengemudi',
        title: 'SIM Pengemudi saat Kejadian',
        inputType: 'camera',
      },
      {
        key: 'stnk',
        title: 'Foto / Salinan STNK Kendaraan',
        inputType: 'camera',
      },
      {
        key: 'foto_kerusakan',
        title: 'Foto Kerusakan Kendaraan',
        subtitle:
          'Ambil foto bagian kendaraan yang mengalami kerusakan atau kehilangan dengan jelas.',
        inputType: 'camera',
      },
      {
        key: 'kronologis_kejadian',
        title: 'Surat Kronologis Kejadian',
        inputType: 'camera',
      },
    ];
  }

  if (lower.includes('meninggal dunia')) {
    const isNonAccident = lower.includes('bukan karena kecelakaan');
    return [
      { key: 'ktp_peserta', title: 'E-KTP Peserta', inputType: 'camera' },
      {
        key: 'kk_peserta',
        title: 'Kartu Keluarga Peserta',
        inputType: 'camera',
      },
      {
        key: 'ktp_ahli_waris',
        title: 'E-KTP Ahli Waris',
        subtitle: 'Ahli Waris yang didaftarkan ketika pembelian asuransi',
        inputType: 'camera',
      },
      {
        key: 'surat_kematian_pilihan',
        title: 'Surat Keterangan Meninggal Dunia',
        isRadioGroup: true,
        radioPrompt: 'Pilih salah satu dokumen yang akan dilampirkan :',
        radioOptions: isNonAccident
          ? [
              'Surat Dokter/Resume Medis berisi diagnosa penyebab peserta meninggal dunia (asli/fotokopi legalisir)',
              'Kronologis meninggal dunia dari Ahli Waris (asli), jika meninggal dunia bukan di Rumah Sakit / fasilitas kesehatan',
            ]
          : [
              'Surat Dokter/Resume Medis berisi diagnosa penyebab peserta meninggal dunia (asli/fotokopi legalisir)',
              'Kronologis meninggal dunia dari Ahli Waris (asli), jika meninggal dunia bukan di Rumah Sakit / fasilitas kesehatan',
              'Surat Keterangan Kepolisian jika peserta meninggal karena kecelakaan lalu lintas (asli/fotokopi legalisir).',
            ],
      },
      {
        key: 'surat_instansi',
        title:
          'Surat Keterangan Meninggal Dunia dari Instansi yang Berwenang (asli/fotokopi legalisir)',
        inputType: 'camera',
      },
    ];
  }

  if (lower.includes('cacat tetap')) {
    return [
      { key: 'ktp_peserta', title: 'E-KTP Peserta', inputType: 'camera' },
      {
        key: 'kk_peserta',
        title: 'Kartu Keluarga Peserta',
        inputType: 'camera',
      },
      {
        key: 'surat_cacat_tetap',
        title:
          'Surat Keterangan Cacat Tetap Keseluruhan (Asli/Fotokopi Legalisir)',
        subtitle:
          'Dikeluarkan oleh Rumah Sakit/Dokter yang memiliki izin praktek di Indonesia sesuai ketentuan undang-undang yang berlaku, yang berisi informasi medis tentang cacat tetap yang diderita Peserta berikut tanggal terjadi musibah.',
        inputType: 'camera',
      },
      {
        key: 'surat_kronologis',
        title:
          'Surat Kronologis terjadinya kecelakaan dari Peserta atau Ahli Waris (Asli)',
        inputType: 'camera',
      },
    ];
  }

  return [
    { key: 'ktp_peserta', title: 'E-KTP Peserta', inputType: 'camera' },
    {
      key: 'kk_peserta',
      title: 'Kartu Keluarga Peserta',
      inputType: 'camera',
    },
    {
      key: 'rincian_biaya_medis',
      title:
        'Rincian Biaya Perawatan Medis yang dikeluarkan Puskesmas atau Rumah Sakit (Asli)',
      inputType: 'camera',
    },
  ];
}

function generateDocPreviewSvg(label: string, isKtp = false): string {
  const bg = isKtp ? '#D8EEFA' : '#F3F4F6';
  const accent = isKtp ? '#1E6091' : '#374151';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="320" viewBox="0 0 520 320">
    <rect width="520" height="320" rx="16" fill="${bg}"/>
    <rect x="22" y="22" width="476" height="276" rx="10" fill="#FFFFFF" fill-opacity="0.82" stroke="${accent}" stroke-width="2" stroke-dasharray="6 5"/>
    <text x="260" y="142" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="${accent}" text-anchor="middle">${label.slice(0, 32)}</text>
    <text x="260" y="176" font-family="Arial, sans-serif" font-size="13" fill="#4B5563" text-anchor="middle">Dokumen Klaim Terunggah</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function generateLkkbPageSvg(pageNum: number): string {
  const isPageOne = pageNum === 1;
  const rowsSvg = isPageOne
    ? `
      <rect x="36" y="112" width="428" height="26" fill="#2E3B6E"/>
      <text x="250" y="130" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">LAPORAN KERUGIAN KENDARAAN BERMOTOR (LKKB)</text>
      <rect x="36" y="146" width="214" height="34" fill="#F9FAFB" stroke="#CBD5E1"/>
      <rect x="250" y="146" width="214" height="34" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="44" y="167" font-family="Arial, sans-serif" font-size="10" fill="#1E293B">1. Nama &amp; Alamat Tertanggung</text>
      <rect x="36" y="180" width="214" height="34" fill="#F9FAFB" stroke="#CBD5E1"/>
      <rect x="250" y="180" width="214" height="34" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="44" y="201" font-family="Arial, sans-serif" font-size="10" fill="#1E293B">2. Merk, Tipe, Tahun &amp; No. Polisi</text>
      <rect x="36" y="214" width="214" height="44" fill="#F9FAFB" stroke="#CBD5E1"/>
      <rect x="250" y="214" width="214" height="44" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="44" y="235" font-family="Arial, sans-serif" font-size="10" fill="#1E293B">3. Tanggal, Jam, Lokasi &amp; Pengemudi</text>
      <rect x="36" y="258" width="214" height="38" fill="#F9FAFB" stroke="#CBD5E1"/>
      <rect x="250" y="258" width="214" height="38" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="44" y="280" font-family="Arial, sans-serif" font-size="10" fill="#1E293B">4. Keperluan &amp; Saksi Kejadian</text>
    `
    : `
      <rect x="36" y="72" width="214" height="120" fill="#F9FAFB" stroke="#CBD5E1"/>
      <rect x="250" y="72" width="214" height="120" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="44" y="94" font-family="Arial, sans-serif" font-size="10" fill="#1E293B">6. Kronologi &amp; Sketsa Kejadian</text>
      <rect x="36" y="192" width="214" height="42" fill="#F9FAFB" stroke="#CBD5E1"/>
      <rect x="250" y="192" width="214" height="42" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="44" y="215" font-family="Arial, sans-serif" font-size="10" fill="#1E293B">7. Tuntutan Pihak Ketiga</text>
      <text x="36" y="264" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">Pernyataan &amp; Persetujuan Pemrosesan Data Klaim ACA</text>
      <text x="380" y="312" font-family="Arial, sans-serif" font-size="9.5" fill="#475569" text-anchor="middle">(Tanda tangan &amp; Nama Tertanggung)</text>
    `;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="350" viewBox="0 0 500 350">
    <rect width="500" height="350" rx="8" fill="#FFFFFF"/>
    <text x="36" y="42" font-family="Arial, sans-serif" font-size="15" font-weight="900" fill="#1D4ED8">ACA</text>
    <text x="36" y="54" font-family="Arial, sans-serif" font-size="7" font-weight="bold" fill="#1E3A8A">ASURANSI</text>
    <text x="250" y="44" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#334155" text-anchor="middle">FORMULIR LKKB — HALAMAN ${pageNum}</text>
    ${rowsSvg}
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function KlaimPolisContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const policyIdParam = searchParams.get('policyId');

  const activePolicies = MOCK_POLICIES.filter((p) => p.status === 'Aktif');
  const initialPolicy = policyIdParam
    ? MOCK_POLICIES.find((p) => p.id === policyIdParam) || activePolicies[0]
    : null;

  const [claimList] = useState<ClaimListItem[]>(INITIAL_CLAIM_LIST);
  const [activeTab, setActiveTab] = useState<ClaimTab>('diproses');
  const [statusFilter, setStatusFilter] = useState<string>('Semua');
  const [typeFilter, setTypeFilter] = useState<string>('Semua');

  const [selectedPolicy, setSelectedPolicy] = useState<PolicyItem | null>(
    initialPolicy
  );
  const [step, setStep] = useState<
    | 'claim_list'
    | 'select_policy'
    | 'select_benefit'
    | 'loss_info'
    | 'required_docs'
    | 'upload_docs'
    | 'beneficiary'
    | 'bank_account'
  >(initialPolicy ? 'select_benefit' : 'claim_list');

  const [selectedBenefit, setSelectedBenefit] = useState<string>('');

  const [lossCause, setLossCause] = useState<string>('');
  const [otherImpacts, setOtherImpacts] = useState<string[]>([]);
  const [replacementMethod, setReplacementMethod] = useState<string>('');
  const [showReplacementSheet, setShowReplacementSheet] = useState(false);

  const [selectedRadioOptions, setSelectedRadioOptions] = useState<
    Record<string, string>
  >({});
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, string>>({});
  const [lkkbFileNames, setLkkbFileNames] = useState<Record<string, string>>({});
  const [showLkkbSheet, setShowLkkbSheet] = useState<string | null>(null);
  const [agreed, setAgreed] = useState(false);

  const [cameraTarget, setCameraTarget] = useState<{
    key: string;
    title: string;
  } | null>(null);
  const [capturedPreview, setCapturedPreview] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const [scanDocKey, setScanDocKey] = useState<string | null>(null);
  const [scannedPages, setScannedPages] = useState<string[]>([]);
  const [activeScanIndex, setActiveScanIndex] = useState<number>(0);
  const [scanReviewMode, setScanReviewMode] = useState<boolean>(false);
  const [flashEnabled, setFlashEnabled] = useState<boolean>(false);

  const [showDocConfirmModal, setShowDocConfirmModal] = useState(false);

  const [recipientType, setRecipientType] = useState<
    'Tertanggung' | 'Ahli Waris' | null
  >(null);
  const [useExistingHeir, setUseExistingHeir] = useState<'yes' | 'change' | null>(
    null
  );
  const [customHeirName, setCustomHeirName] = useState('');
  const [customHeirRelation, setCustomHeirRelation] = useState('');

  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [bankModalState, setBankModalState] = useState<
    'none' | 'confirm' | 'success'
  >('none');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const scanGalleryInputRef = useRef<HTMLInputElement>(null);

  const isTotalLossVehicle =
    selectedPolicy?.category === 'Asuransi Kendaraan' &&
    selectedBenefit === 'Kehilangan Total Kendaraan';

  const isTotalDamageVehicle =
    selectedPolicy?.category === 'Asuransi Kendaraan' &&
    selectedBenefit === 'Kerusakan Total Kendaraan';

  const isVehicleInspectionFlow =
    selectedPolicy?.category === 'Asuransi Kendaraan' &&
    !isTotalLossVehicle &&
    (selectedBenefit === 'Kerusakan Sebagian pada Kendaraan' ||
      selectedBenefit ===
        'Kerusakan Sebagian Kendaraan dan Tuntutan dari Pihak ketiga' ||
      selectedBenefit === 'Kehilangan Sebagian pada Kendaraan' ||
      isTotalDamageVehicle);

  const isVehicleLossInfoFlow =
    selectedPolicy?.category === 'Asuransi Kendaraan' &&
    (isTotalLossVehicle || isVehicleInspectionFlow);

  const openCamera = (key: string, title: string) => {
    setCameraTarget({ key, title });
    setCapturedPreview(null);
  };

  const handleShutter = () => {
    if (!cameraTarget) return;
    const isKtp = cameraTarget.key.includes('ktp');
    setCapturedPreview(generateDocPreviewSvg(cameraTarget.title, isKtp));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCapturedPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCamera = () => {
    if (!cameraTarget || !capturedPreview) return;
    setUploadedDocs((prev) => ({ ...prev, [cameraTarget.key]: capturedPreview }));
    setCameraTarget(null);
    setCapturedPreview(null);
  };

  const openScanFormulir = (docKey: string) => {
    setScanDocKey(docKey);
    setScannedPages([]);
    setActiveScanIndex(0);
    setScanReviewMode(false);
  };

  const handleScanShutter = () => {
    const nextPageNum = scannedPages.length + 1;
    const nextImg = generateLkkbPageSvg(nextPageNum);
    setScannedPages((prev) => {
      const updated = [...prev, nextImg];
      setActiveScanIndex(updated.length - 1);
      return updated;
    });
  };

  const handleScanGalleryPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setScannedPages((prev) => {
          const updated = [...prev, reader.result as string];
          setActiveScanIndex(updated.length - 1);
          return updated;
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteScannedPage = (idx: number) => {
    setScannedPages((prev) => {
      const filtered = prev.filter((_, i) => i !== idx);
      if (filtered.length === 0) {
        setScanReviewMode(false);
        setActiveScanIndex(0);
      } else if (activeScanIndex >= filtered.length) {
        setActiveScanIndex(filtered.length - 1);
      }
      return filtered;
    });
  };

  const handleSaveScannedPages = () => {
    if (!scanDocKey || scannedPages.length === 0) return;
    setUploadedDocs((prev) => ({ ...prev, [scanDocKey]: scannedPages[0] }));
    setLkkbFileNames((prev) => ({
      ...prev,
      [scanDocKey]: `Formulir-${scannedPages.length}-Halaman.pdf`,
    }));
    setScanDocKey(null);
    setScannedPages([]);
    setScanReviewMode(false);
  };

  const toggleOtherImpact = (impact: string) => {
    if (impact === 'Tidak Ada') {
      setOtherImpacts((prev) =>
        prev.includes('Tidak Ada') ? [] : ['Tidak Ada']
      );
      return;
    }
    setOtherImpacts((prev) => {
      const withoutNone = prev.filter((item) => item !== 'Tidak Ada');
      if (withoutNone.includes(impact)) {
        return withoutNone.filter((item) => item !== impact);
      }
      return [...withoutNone, impact];
    });
  };

  const handleDownloadTemplate = (labelText?: string) => {
    const title = labelText || 'TEMPLATE FORMULIR KLAIM KENDARAAN ACA';
    const content = `${title}\nSilakan lengkapi data, kronologi kejadian, tanda tangan, dan materai.`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Template-Formulir-ACA.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePdfSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !showLkkbSheet) return;
    setLkkbFileNames((prev) => ({ ...prev, [showLkkbSheet]: file.name }));
    setShowLkkbSheet(null);
  };

  /* ==========================================================================
   * OVERLAY SCAN FORMULIR MULTI-HALAMAN
   * ======================================================================== */
  if (scanDocKey) {
    const previewPage =
      scannedPages[activeScanIndex] || generateLkkbPageSvg(1);

    return (
      <div className="fixed inset-0 bg-[#E5E5E5] z-50 flex flex-col justify-between">
        <header className="bg-[#0D0D0D] text-white px-4 h-15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setScanDocKey(null);
                setScannedPages([]);
                setScanReviewMode(false);
              }}
              aria-label="Tutup Scan Formulir"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
            >
              <X size={18} />
            </button>
            <h1 className="text-[16px] font-semibold">Scan Formulir</h1>
          </div>

          {!scanReviewMode && (
            <button
              type="button"
              onClick={() => setFlashEnabled((f) => !f)}
              aria-label="Flash Kamera"
              className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${
                flashEnabled
                  ? 'bg-[#F5A623] text-white'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              <Zap size={16} />
            </button>
          )}
        </header>

        <div className="flex-1 flex items-center justify-center p-4 overflow-hidden">
          <div className="relative w-full max-w-md bg-white rounded-md shadow-lg overflow-hidden border border-gray-200">
            <img
              src={previewPage}
              alt={`Halaman ${activeScanIndex + 1}`}
              className="w-full h-auto object-contain select-none"
            />

            {scanReviewMode && scannedPages.length > 0 && (
              <button
                type="button"
                onClick={() => handleDeleteScannedPage(activeScanIndex)}
                aria-label="Hapus Halaman"
                className="w-9 h-9 rounded-full bg-[#1C1C1C] hover:bg-black text-white flex items-center justify-center shadow-md cursor-pointer"
                style={{ position: 'absolute', bottom: '12px', right: '12px' }}
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        </div>

        <div className="bg-[#0D0D0D] text-white px-5 pt-4 pb-8">
          {scanReviewMode ? (
            <div className="max-w-md mx-auto space-y-5">
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {scannedPages.map((imgSrc, idx) => {
                  const isActive = idx === activeScanIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveScanIndex(idx)}
                      className={`relative w-12 h-16 rounded-md overflow-hidden shrink-0 border-2 cursor-pointer ${
                        isActive
                          ? 'border-[#F5A623]'
                          : 'border-transparent opacity-75'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`Thumb ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${
                          isActive
                            ? 'bg-[#F5A623] text-white'
                            : 'bg-[#1C1C1C] text-white'
                        }`}
                        style={{
                          position: 'absolute',
                          bottom: '2px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                        }}
                      >
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setScannedPages([]);
                    setActiveScanIndex(0);
                    setScanReviewMode(false);
                  }}
                  className="h-[46px] rounded-xl border border-[#F5A623] text-[#F5A623] font-semibold text-[13.5px] hover:bg-white/5 transition cursor-pointer"
                >
                  Hapus Pemindaian
                </button>
                <button
                  type="button"
                  onClick={handleSaveScannedPages}
                  className="h-[46px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[13.5px] transition cursor-pointer"
                >
                  Simpan
                </button>
              </div>
            </div>
          ) : (
            <div className="max-w-md mx-auto">
              <div className="relative flex items-center justify-center h-16">
                <button
                  type="button"
                  onClick={() => scanGalleryInputRef.current?.click()}
                  aria-label="Pilih dari Galeri"
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                  style={{ position: 'absolute', left: '12px' }}
                >
                  <ImagePlus size={18} />
                </button>

                <button
                  type="button"
                  onClick={handleScanShutter}
                  aria-label="Scan Halaman"
                  className="w-16 h-16 rounded-full border-2 border-white p-1 flex items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer"
                >
                  <span className="w-full h-full rounded-full bg-white block" />
                </button>

                <input
                  ref={scanGalleryInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleScanGalleryPick}
                  className="hidden"
                />
              </div>

              {scannedPages.length > 0 && (
                <div className="flex items-center justify-between gap-3 pt-4 mt-2">
                  <div className="flex items-center gap-2.5 overflow-x-auto">
                    {scannedPages.map((imgSrc, idx) => {
                      const isActive = idx === activeScanIndex;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveScanIndex(idx)}
                          className={`relative w-12 h-16 rounded-md overflow-hidden shrink-0 border-2 cursor-pointer ${
                            isActive
                              ? 'border-[#F5A623]'
                              : 'border-transparent opacity-80'
                          }`}
                        >
                          <img
                            src={imgSrc}
                            alt={`Halaman ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <span
                            className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${
                              isActive
                                ? 'bg-[#F5A623] text-white'
                                : 'bg-[#1C1C1C] text-white'
                            }`}
                            style={{
                              position: 'absolute',
                              bottom: '2px',
                              left: '50%',
                              transform: 'translateX(-50%)',
                            }}
                          >
                            {idx + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setScanReviewMode(true)}
                    aria-label="Tinjau Hasil Scan"
                    className="w-10 h-14 rounded-full bg-[#F5A623] hover:bg-[#e59819] text-white flex items-center justify-center shrink-0 transition cursor-pointer"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * OVERLAY KAMERA FOTO DOKUMEN STANDAR
   * ======================================================================== */
  if (cameraTarget) {
    const isKtp = cameraTarget.key.includes('ktp');
    const headerTitle = isKtp ? 'Foto E-KTP' : 'Ambil Foto Dokumen';
    const helperText = isKtp
      ? 'Pastikan E-KTP berada pada area terang dan terlihat jelas'
      : 'Pastikan dokumen berada pada area terang dan terlihat jelas';

    return (
      <div className="fixed inset-0 bg-[#6E6E6E] z-50 flex flex-col justify-between text-white">
        <header className="bg-[#0D0D0D] px-4 h-15 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setCameraTarget(null);
              setCapturedPreview(null);
            }}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft size={18} />
          </button>
          <h1 className="text-[16px] font-semibold">{headerTitle}</h1>
        </header>

        <div className="flex-1 flex items-center justify-center px-5">
          {capturedPreview ? (
            <div className="w-full max-w-md rounded-2xl overflow-hidden bg-white shadow-xl">
              <img
                src={capturedPreview}
                alt={cameraTarget.title}
                className="w-full h-56 object-cover"
              />
            </div>
          ) : (
            <div className="w-full max-w-md h-56 rounded-2xl border-2 border-white/90 bg-white/10 backdrop-blur-[1px] flex flex-col items-center justify-center p-4 text-center">
              <Camera size={36} className="text-white/80 mb-2" />
              <p className="text-[12.5px] text-white/90 font-medium px-4">
                {cameraTarget.title}
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-3 inline-flex items-center gap-1.5 bg-black/45 hover:bg-black/65 text-white text-[11px] px-3 py-1.5 rounded-full cursor-pointer transition"
              >
                <ImagePlus size={13} />
                <span>Pilih dari Galeri</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          )}
        </div>

        <div className="bg-[#0D0D0D] px-6 pt-5 pb-9">
          {capturedPreview ? (
            <div className="max-w-md mx-auto flex items-center justify-between px-4">
              <button
                type="button"
                onClick={() => setCapturedPreview(null)}
                className="text-[15px] font-medium text-white hover:opacity-80 cursor-pointer"
              >
                Ambil Ulang
              </button>
              <button
                type="button"
                onClick={handleSaveCamera}
                className="text-[15px] font-semibold text-white hover:opacity-80 cursor-pointer"
              >
                Simpan
              </button>
            </div>
          ) : (
            <div className="max-w-md mx-auto flex flex-col items-center text-center">
              <p className="text-[12.5px] text-white/90 max-w-[260px] leading-relaxed mb-6">
                {helperText}
              </p>
              <button
                type="button"
                onClick={handleShutter}
                aria-label="Ambil Foto"
                className="w-16 h-16 rounded-full border-2 border-white p-1 flex items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer"
              >
                <span className="w-full h-full rounded-full bg-white block" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * TAMPILAN AWAL /KLAIM: KLAIM POLIS (DIPROSES / SELESAI / BATAL)
   * ======================================================================== */
  if (step === 'claim_list') {
    const filteredClaims = claimList.filter((item) => {
      const matchTab = item.tab === activeTab;
      const matchStatus =
        statusFilter === 'Semua' || item.claimStatus === statusFilter;
      const matchType =
        typeFilter === 'Semua' || item.categoryLabel === typeFilter;
      return matchTab && matchStatus && matchType;
    });

    return (
      <div className="min-h-[calc(100dvh-64px)] bg-[#F7F7F7] flex flex-col pb-8">
        <div
          className="relative overflow-hidden text-white px-4 md:px-6 h-24 flex items-center"
          style={{
            background:
              'linear-gradient(90deg, #8B0D5B 0%, #B81462 55%, #D31B6C 100%)',
          }}
        >
          <div className="max-w-3xl w-full mx-auto flex items-center justify-between">
            <div>
              <h1 className="text-[20px] font-bold tracking-tight">
                Klaim Polis
              </h1>
              <button
                type="button"
                onClick={() => {
                  setSelectedPolicy(null);
                  setStep('select_policy');
                }}
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold bg-white/20 hover:bg-white/30 px-2.5 py-0.5 rounded-lg transition cursor-pointer"
              >
                <Plus size={12} />
                <span>Ajukan Klaim</span>
              </button>
            </div>

            <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
              <div className="w-12 h-14 bg-white/95 rounded-lg shadow-sm rotate-12 flex flex-col justify-center px-2 gap-1.5">
                <span className="h-1 w-full bg-[#E91E63]/70 rounded-full" />
                <span className="h-1 w-3/4 bg-[#E91E63]/70 rounded-full" />
                <span className="h-1 w-4/5 bg-[#E91E63]/70 rounded-full" />
              </div>
              <span
                className="w-7 h-7 rounded-full bg-[#F5A623] text-white flex items-center justify-center shadow-sm"
                style={{ position: 'absolute', bottom: '2px', right: '2px' }}
              >
                <Check size={15} strokeWidth={3} />
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white border-b border-gray-200">
          <div className="max-w-3xl mx-auto grid grid-cols-3 text-[13px] font-semibold">
            {(
              [
                { key: 'diproses', label: 'Diproses' },
                { key: 'selesai', label: 'Selesai' },
                { key: 'batal', label: 'Batal' },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-3.5 text-center border-b-2 transition cursor-pointer ${
                    isActive
                      ? 'border-[#D81B60] text-[#D81B60]'
                      : 'border-transparent text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-3.5 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="relative bg-white rounded-xl border border-gray-200 px-3.5 h-10 flex items-center justify-between">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter Status"
                className="w-full appearance-none bg-transparent text-[12.5px] font-medium text-gray-800 pr-5 focus:outline-none cursor-pointer"
              >
                <option value="Semua">Status</option>
                <option value="Pengajuan Klaim">Pengajuan Klaim</option>
                <option value="Revisi Dokumen">Revisi Dokumen</option>
                <option value="SPK Terbit">SPK Terbit</option>
                <option value="SKHP Terbit">SKHP Terbit</option>
                <option value="Sedang Diperbaiki">Sedang Diperbaiki</option>
                <option value="Proses Pembayaran">Proses Pembayaran</option>
              </select>
              <ChevronDown
                size={16}
                className="text-gray-700 pointer-events-none shrink-0"
              />
            </div>

            <div className="relative bg-white rounded-xl border border-gray-200 px-3.5 h-10 flex items-center justify-between">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                aria-label="Filter Tipe Asuransi"
                className="w-full appearance-none bg-transparent text-[12.5px] font-medium text-gray-800 pr-5 focus:outline-none cursor-pointer"
              >
                <option value="Semua">Semua Asuransi</option>
                <option value="Asuransi Kendaraan">Asuransi Kendaraan</option>
                <option value="Asuransi Perjalanan">Asuransi Perjalanan</option>
                <option value="Asuransi Kecelakaan">Asuransi Kecelakaan</option>
              </select>
              <ChevronDown
                size={16}
                className="text-gray-700 pointer-events-none shrink-0"
              />
            </div>
          </div>

          {filteredClaims.length === 0 ? (
            <div className="py-16 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-14 rounded-lg bg-[#E0E0E0] flex flex-col justify-center px-2.5 gap-1.5">
                <span className="h-1 w-full bg-[#BDBDBD] rounded-full" />
                <span className="h-1 w-4/5 bg-[#BDBDBD] rounded-full" />
                <span className="h-1 w-3/5 bg-[#BDBDBD] rounded-full" />
              </div>
              <p className="text-[13px] font-medium text-gray-400">
                Tidak ada klaim
              </p>
            </div>
          ) : (
            filteredClaims.map((claim) => (
              <button
                key={claim.id}
                type="button"
                onClick={() => router.push('/klaim/status')}
                className="w-full bg-white hover:bg-gray-50/70 rounded-2xl p-4 shadow-2xs border border-gray-100 text-left transition cursor-pointer"
              >
                <span className="inline-block bg-[#FFF6E5] text-[#F5A623] text-[10.5px] font-semibold px-2.5 py-1 rounded-md mb-2.5">
                  {claim.categoryLabel}
                </span>

                <div className="flex items-center gap-3.5 pb-3 border-b border-gray-100">
                  <div className="w-14 h-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center p-1.5 shrink-0">
                    <img
                      src={claim.providerLogo}
                      alt={claim.provider}
                      className="max-h-8 max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="text-[14.5px] font-bold text-gray-900">
                      {claim.productName}
                    </h2>
                    <p className="text-[12px] text-gray-700 mt-0.5">
                      Periode Perlindungan :{' '}
                      <span className="font-bold">{claim.period}</span>
                    </p>
                  </div>
                </div>

                <div className="pt-3 flex items-end justify-between gap-4">
                  <div>
                    <span className="block text-[11px] text-gray-400">
                      Status Klaim
                    </span>
                    <span className="block text-[12.5px] font-semibold text-[#F5A623] mt-0.5">
                      {claim.claimStatus}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="block text-[11px] text-gray-400">
                      Tanggal Pengajuan
                    </span>
                    <span className="block text-[12.5px] font-bold text-gray-900 mt-0.5">
                      {claim.submittedDate}
                    </span>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * STEP 0: PILIH POLIS AKTIF
   * ======================================================================== */
  if (step === 'select_policy' || !selectedPolicy) {
    return (
      <div className="min-h-[calc(100dvh-64px)] bg-[#F7F7F7] flex flex-col pb-6">
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-3xl mx-auto px-4 md:px-6 h-13 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStep('claim_list')}
              className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-[16px] font-bold text-gray-900">Klaim Polis</h1>
          </div>
        </header>

        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-3.5 space-y-2.5">
          <h2 className="text-[14px] font-bold text-gray-900 mb-1">
            Pilih Polis Aktif yang Ingin Diklaim
          </h2>

          {activePolicies.map((pol) => (
            <button
              key={pol.id}
              type="button"
              onClick={() => {
                setSelectedPolicy(pol);
                setSelectedBenefit('');
                setLossCause('');
                setOtherImpacts([]);
                setReplacementMethod('');
                setUploadedDocs({});
                setLkkbFileNames({});
                setSelectedRadioOptions({});
                setAgreed(false);
                setStep('select_benefit');
              }}
              className="w-full bg-white hover:bg-gray-50 rounded-2xl p-3.5 shadow-2xs border border-gray-100 flex items-center justify-between gap-3 text-left transition cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center p-1.5 shrink-0">
                  <img
                    src={pol.providerLogo}
                    alt={pol.provider}
                    className="max-h-7 max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#2E7D32]">
                    {pol.status} • {pol.category}
                  </p>
                  <h3 className="text-[14px] font-bold text-gray-900 truncate mt-0.5">
                    {pol.productName}
                  </h3>
                  <p className="text-[11.5px] text-gray-500 mt-0.5">
                    Premi {formatRupiah(pol.price)} • Berlaku s.d.{' '}
                    {pol.validUntil}
                  </p>
                </div>
              </div>
              <ChevronRight size={18} className="text-gray-600 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  const isVehicleClaim = selectedPolicy.category === 'Asuransi Kendaraan';
  const benefitOptions =
    BENEFITS_BY_CATEGORY[selectedPolicy.category] ||
    BENEFITS_BY_CATEGORY['Asuransi Kecelakaan'];
  const warningNote = isVehicleClaim
    ? 'Pengajuan Klaim harus sudah dilaporkan maksimal dalam waktu 5×24 jam setelah terjadinya kerugian.'
    : 'Pengajuan Klaim harus dilaporkan maksimal dalam waktu 30 (tiga puluh) hari kalender setelah tanggal terjadinya musibah';

  /* ==========================================================================
   * STEP 1: PILIH JENIS KLAIM
   * ======================================================================== */
  if (step === 'select_benefit') {
    return (
      <div className="min-h-[calc(100dvh-64px)] bg-[#F7F7F7] flex flex-col justify-between">
        <div>
          <header className="bg-white border-b border-gray-100">
            <div className="max-w-3xl mx-auto px-4 md:px-6 h-13 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  policyIdParam ? router.back() : setStep('select_policy')
                }
                className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-[16px] font-bold text-gray-900">
                Pilih Jenis Klaim
              </h1>
            </div>
          </header>

          <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4">
            <h2 className="text-[14px] font-medium text-gray-900 mb-3">
              {isVehicleClaim
                ? 'Pilih jenis kerugian yang dialami kendaraan Anda'
                : 'Klaim mana yang ingin Anda ajukan ?'}
            </h2>

            <div className="space-y-2.5">
              {benefitOptions.map((benefit) => {
                const isSelected = selectedBenefit === benefit;

                return (
                  <button
                    key={benefit}
                    type="button"
                    onClick={() => {
                      setSelectedBenefit(benefit);
                      setLossCause('');
                      setOtherImpacts([]);
                      setReplacementMethod('');
                      setUploadedDocs({});
                      setLkkbFileNames({});
                      setSelectedRadioOptions({});
                      setAgreed(false);
                    }}
                    className={`w-full bg-white rounded-2xl px-4 py-3.5 text-left flex items-center gap-3 transition cursor-pointer ${
                      isSelected
                        ? 'border border-[#F5A623] shadow-2xs'
                        : 'border border-gray-100 hover:border-gray-200 shadow-2xs'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-[#F5A623]' : 'border-gray-300'
                      }`}
                    >
                      {isSelected && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                      )}
                    </span>
                    <span className="text-[12.5px] font-medium text-gray-900 leading-snug">
                      {benefit}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bg-white border-t border-gray-100 px-4 md:px-6 py-4 mt-4">
          <div className="max-w-3xl mx-auto space-y-3.5">
            <div className="flex items-start gap-2.5">
              <span className="w-4.5 h-4.5 rounded-full bg-[#B71C1C] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                i
              </span>
              <p className="text-[11.5px] text-gray-800 leading-snug">
                {warningNote}
              </p>
            </div>

            <button
              type="button"
              disabled={!selectedBenefit}
              onClick={() =>
                setStep(isVehicleLossInfoFlow ? 'loss_info' : 'required_docs')
              }
              className={`w-full h-[46px] rounded-xl font-semibold text-[14px] text-white transition cursor-pointer ${
                selectedBenefit
                  ? 'bg-[#F5A623] hover:bg-[#e59819]'
                  : 'bg-[#D6D6D6] cursor-not-allowed'
              }`}
            >
              Lanjutkan Klaim
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * STEP 1B: INFORMASI KERUGIAN & PILIH METODE PENGGANTIAN
   * ======================================================================== */
  if (step === 'loss_info') {
    const canChooseMethod = lossCause !== '' && otherImpacts.length > 0;

    return (
      <div className="min-h-[calc(100dvh-64px)] bg-[#F7F7F7] flex flex-col justify-between">
        <div>
          <header className="bg-white border-b border-gray-100">
            <div className="max-w-3xl mx-auto px-4 md:px-6 h-13 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep('select_benefit')}
                className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-[16px] font-bold text-gray-900">
                Informasi Kerugian
              </h1>
            </div>
          </header>

          <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 space-y-3.5">
            <h2 className="text-[14px] font-medium text-gray-900">
              Lengkapi informasi berikut
            </h2>

            <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
              <h3 className="text-[13.5px] font-bold text-gray-900 mb-3">
                Penyebab Utama Kerugian<span className="text-[#D32F2F]">*</span>
              </h3>

              <div className="space-y-3">
                {LOSS_CAUSES.map((cause) => {
                  const isSelected = lossCause === cause;
                  return (
                    <button
                      key={cause}
                      type="button"
                      onClick={() => setLossCause(cause)}
                      className="w-full flex items-center gap-3 text-left cursor-pointer"
                    >
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          isSelected ? 'border-[#F5A623]' : 'border-gray-300'
                        }`}
                      >
                        {isSelected && (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                        )}
                      </span>
                      <span className="text-[13px] text-gray-900">{cause}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
              <h3 className="text-[13.5px] font-bold text-gray-900 mb-3">
                Dampak Kerugian Lainnya<span className="text-[#D32F2F]">*</span>
              </h3>

              <div className="space-y-3">
                {OTHER_IMPACTS.map((impact) => {
                  const isChecked = otherImpacts.includes(impact);
                  return (
                    <button
                      key={impact}
                      type="button"
                      onClick={() => toggleOtherImpact(impact)}
                      className="w-full flex items-center gap-3 text-left cursor-pointer"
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
                      <span className="text-[13px] text-gray-900">{impact}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border-t border-gray-100 px-4 md:px-6 py-4 mt-4">
          <div className="max-w-3xl mx-auto space-y-3.5">
            <div className="flex items-start gap-2.5">
              <span className="w-4.5 h-4.5 rounded-full bg-[#B71C1C] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                i
              </span>
              <p className="text-[11.5px] text-gray-800 leading-snug">
                {warningNote}
              </p>
            </div>

            <button
              type="button"
              disabled={!canChooseMethod}
              onClick={() => setShowReplacementSheet(true)}
              className={`w-full h-[46px] rounded-xl font-semibold text-[14px] text-white transition cursor-pointer ${
                canChooseMethod
                  ? 'bg-[#F5A623] hover:bg-[#e59819]'
                  : 'bg-[#D6D6D6] cursor-not-allowed'
              }`}
            >
              Pilih Metode Penggantian
            </button>
          </div>
        </div>

        {showReplacementSheet && (
          <div className="fixed inset-0 bg-black/55 z-50 flex items-end md:items-center justify-center">
            <div className="w-full max-w-md bg-white rounded-t-3xl md:rounded-2xl p-5">
              <div className="w-9 h-1 bg-gray-200 rounded-full mx-auto mb-3" />
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[15.5px] font-bold text-gray-900">
                  Pilih Metode Penggantian
                </h3>
                <button
                  type="button"
                  onClick={() => setShowReplacementSheet(false)}
                  className="p-1 text-gray-800 cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-2.5">
                {REPLACEMENT_METHODS.map((m) => {
                  const isSelected = replacementMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setReplacementMethod(m.id);
                        setShowReplacementSheet(false);
                        setStep('required_docs');
                      }}
                      className={`w-full rounded-2xl p-3.5 text-left flex items-center justify-between gap-3 transition cursor-pointer ${
                        isSelected
                          ? 'bg-[#FFF9EE] border border-[#F5A623]'
                          : 'bg-white hover:bg-gray-50 border border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-xl bg-[#FFF4E0] text-[#F5A623] flex items-center justify-center shrink-0">
                          {m.icon === 'wrench' && <Wrench size={18} />}
                          {m.icon === 'receipt' && <Receipt size={18} />}
                          {m.icon === 'total' && <ClipboardCheck size={18} />}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-bold text-gray-900">
                            {m.title}
                          </p>
                          <p className="text-[11.5px] text-gray-500 mt-0.5 truncate">
                            {m.subtitle}
                          </p>
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-gray-700 shrink-0" />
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

  const requiredDocsList = getRequiredDocsForBenefit(
    selectedPolicy.category,
    selectedBenefit
  );
  const formDocsList = requiredDocsList.filter(
    (d) => d.inputType === 'file_upload'
  );

  /* ==========================================================================
   * STEP 2: DOKUMEN PENGAJUAN KLAIM
   * ======================================================================== */
  if (step === 'required_docs') {
    const defaultCause =
      selectedBenefit === 'Kehilangan Sebagian pada Kendaraan' ||
      isTotalLossVehicle
        ? 'Pencurian'
        : 'Kecelakaan';
    const defaultReplacement =
      isTotalLossVehicle || isTotalDamageVehicle
        ? 'Penggantian Total'
        : 'Perbaikan Kendaraan';

    return (
      <div className="min-h-[calc(100dvh-64px)] bg-[#F7F7F7] flex flex-col justify-between">
        <div>
          <header className="bg-white border-b border-gray-100">
            <div className="max-w-3xl mx-auto px-4 md:px-6 h-13 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setStep(isVehicleLossInfoFlow ? 'loss_info' : 'select_benefit')
                }
                className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-[16px] font-bold text-gray-900">
                Dokumen Pengajuan Klaim
              </h1>
            </div>
          </header>

          <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-3.5 space-y-3">
            <div className="bg-white rounded-2xl p-3.5 shadow-2xs border border-gray-100 flex items-center gap-3">
              <div className="w-12 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center p-1.5 shrink-0">
                <img
                  src={selectedPolicy.providerLogo}
                  alt={selectedPolicy.provider}
                  className="max-h-7 max-w-full object-contain"
                />
              </div>
              <div>
                <p className="text-[11px] text-gray-400">Jenis Klaim</p>
                <p className="text-[12.5px] font-semibold text-gray-900 leading-snug">
                  {selectedBenefit}
                </p>
              </div>
            </div>

            {isVehicleLossInfoFlow && (
              <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100 space-y-2.5">
                <div>
                  <p className="text-[11px] text-gray-400">
                    Penyebab Utama Kerugian
                  </p>
                  <p className="text-[13px] font-semibold text-gray-900 mt-0.5">
                    {lossCause || defaultCause}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-gray-400">
                    Dampak Kerugian Lainnya
                  </p>
                  {otherImpacts.length > 0 ? (
                    <div className="mt-0.5 space-y-0.5">
                      {otherImpacts.map((imp) => (
                        <p
                          key={imp}
                          className="text-[13px] font-semibold text-gray-900"
                        >
                          {imp}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[13px] font-semibold text-gray-900 mt-0.5">
                      Tidak Ada
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-[11px] text-gray-400">
                    Metode Penggantian
                  </p>
                  <p className="text-[13px] font-semibold text-gray-900 mt-0.5">
                    {replacementMethod || defaultReplacement}
                  </p>
                </div>
              </div>
            )}

            <p className="text-[12px] text-gray-800 leading-snug">
              Untuk melanjutkan proses klaim Anda harus mengunggah
              dokumen-dokumen berikut :
            </p>

            <div>
              <h2 className="text-[13px] font-bold text-gray-900 mb-1.5">
                Dokumen Wajib
              </h2>

              <ol className="list-decimal pl-5 space-y-1.5 text-[12px] text-gray-800 leading-snug">
                {requiredDocsList
                  .filter((d) => d.inputType !== 'file_upload')
                  .map((doc) => (
                    <li key={doc.key}>
                      {doc.isRadioGroup ? (
                        <>
                          <span>{doc.title} (pilih salah satu)</span>
                          <ul className="list-disc pl-4 mt-1 space-y-1 text-[11.5px] text-gray-700 leading-snug">
                            {doc.radioOptions?.map((opt, idx) => (
                              <li key={opt}>
                                {opt}
                                {idx < (doc.radioOptions?.length || 0) - 1
                                  ? ', atau'
                                  : ''}
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <span>
                          {doc.title}
                          {doc.subtitle && doc.key === 'ktp_ahli_waris'
                            ? ` (${doc.subtitle.toLowerCase()})`
                            : ''}
                        </span>
                      )}
                    </li>
                  ))}
              </ol>
            </div>

            {formDocsList.length > 0 && (
              <div className="pt-1 space-y-3">
                <h2 className="text-[13px] font-bold text-gray-900">
                  Formulir{' '}
                  <span className="font-normal text-gray-600">
                    (Unduh dan isi formulir sebelum diunggah kembali)
                  </span>
                </h2>

                {formDocsList.map((formDoc) => (
                  <div key={formDoc.key}>
                    <div className="flex items-center gap-2 mb-2 text-[12.5px] text-gray-800">
                      <FileText size={16} className="text-gray-600 shrink-0" />
                      <span>{formDoc.title}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDownloadTemplate(formDoc.title)}
                      className="h-[38px] px-4 rounded-lg bg-white hover:bg-[#FFF9F0] border border-[#F5A623] text-[#F5A623] font-semibold text-[12.5px] inline-flex items-center gap-2 transition cursor-pointer"
                    >
                      <span>{formDoc.templateLabel || 'Unduh Formulir'}</span>
                      <Download size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white border-t border-gray-100 px-4 md:px-6 py-4 mt-4">
          <div className="max-w-3xl mx-auto space-y-3.5">
            <div className="flex items-start gap-2.5">
              <span className="w-4.5 h-4.5 rounded-full bg-[#B71C1C] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                i
              </span>
              <p className="text-[11.5px] text-gray-800 leading-snug">
                {warningNote}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setStep('upload_docs')}
              className="w-full h-[46px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] transition cursor-pointer"
            >
              Mulai Unggah Dokumen
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * STEP 3: UNGGAH DOKUMEN
   * ======================================================================== */
  if (step === 'upload_docs') {
    const isAllDocsUploaded = requiredDocsList.every((doc) => {
      if (doc.inputType === 'file_upload') {
        return Boolean(lkkbFileNames[doc.key] || uploadedDocs[doc.key]);
      }
      if (doc.isRadioGroup) {
        return Boolean(selectedRadioOptions[doc.key] && uploadedDocs[doc.key]);
      }
      return Boolean(uploadedDocs[doc.key]);
    });

    const isFormComplete = isAllDocsUploaded && agreed;

    const handleNextAfterUpload = () => {
      if (isVehicleInspectionFlow) {
        router.push(`/asuransi/kendaraan/veh-001/beli/inspeksi?mode=klaim`);
      } else {
        setShowDocConfirmModal(true);
      }
    };

    return (
      <div className="min-h-[calc(100dvh-64px)] bg-[#F7F7F7] flex flex-col justify-between pb-8">
        <div>
          <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
            <div className="max-w-3xl mx-auto px-4 md:px-6 h-13 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep('required_docs')}
                className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-[16px] font-bold text-gray-900">
                Unggah Dokumen
              </h1>
            </div>
          </header>

          <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-3.5 space-y-3">
            <div className="bg-white rounded-2xl p-3.5 shadow-2xs border border-gray-100 flex items-center gap-3">
              <div className="w-12 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center p-1.5 shrink-0">
                <img
                  src={selectedPolicy.providerLogo}
                  alt={selectedPolicy.provider}
                  className="max-h-7 max-w-full object-contain"
                />
              </div>
              <div>
                <p className="text-[11px] text-gray-400">Jenis Klaim</p>
                <p className="text-[12.5px] font-semibold text-gray-900 leading-snug mt-0.5">
                  {selectedBenefit}
                </p>
              </div>
            </div>

            <p className="text-[12.5px] text-gray-800">
              Mohon lengkapi dokumen-dokumen berikut ini;
            </p>

            {requiredDocsList.map((doc) => {
              const cardTitle = doc.uploadTitle || doc.title;

              if (doc.inputType === 'file_upload') {
                const fileName = lkkbFileNames[doc.key];
                const scannedImg = uploadedDocs[doc.key];
                const isUploaded = Boolean(fileName || scannedImg);

                return (
                  <div
                    key={doc.key}
                    className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100"
                  >
                    <h3 className="text-[13.5px] font-semibold text-gray-900 mb-3 leading-snug">
                      {cardTitle}
                    </h3>

                    {isUploaded ? (
                      <div className="w-full h-[50px] rounded-xl bg-[#E8F5E9] border border-[#A5D6A7] px-4 flex items-center justify-between">
                        <span className="text-[12.5px] font-medium text-[#2E7D32] truncate pr-2">
                          File Terunggah
                        </span>
                        <span className="w-6 h-6 rounded-full bg-[#2E7D32] text-white flex items-center justify-center shrink-0">
                          <Check size={14} strokeWidth={2.8} />
                        </span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowLkkbSheet(doc.key)}
                        className="w-full h-[50px] rounded-xl bg-[#FFF6E5] hover:bg-[#ffefd1] border border-[#F5A623]/40 px-4 flex items-center justify-between transition cursor-pointer"
                      >
                        <span className="text-[12.5px] font-medium text-[#F5A623]">
                          Unggah File
                        </span>
                        <span className="w-8 h-8 rounded-full bg-[#FCE9C5] text-[#F5A623] flex items-center justify-center">
                          <CloudUpload size={16} />
                        </span>
                      </button>
                    )}
                  </div>
                );
              }

              if (doc.isRadioGroup) {
                const selectedOpt = selectedRadioOptions[doc.key] || '';
                const preview = uploadedDocs[doc.key];

                return (
                  <div
                    key={doc.key}
                    className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100"
                  >
                    <h3 className="text-[13.5px] font-semibold text-gray-900">
                      {cardTitle}
                    </h3>
                    <p className="text-[11.5px] text-gray-400 mt-0.5 mb-3">
                      {doc.radioPrompt}
                    </p>

                    <div className="space-y-2.5">
                      {doc.radioOptions?.map((opt) => {
                        const isSelected = selectedOpt === opt;

                        return (
                          <div
                            key={opt}
                            onClick={() => {
                              if (selectedOpt !== opt) {
                                setSelectedRadioOptions((prev) => ({
                                  ...prev,
                                  [doc.key]: opt,
                                }));
                                setUploadedDocs((prev) => {
                                  const next = { ...prev };
                                  delete next[doc.key];
                                  return next;
                                });
                              }
                            }}
                            className={`w-full rounded-xl p-3 text-left transition cursor-pointer ${
                              isSelected
                                ? 'bg-[#FFF6E5] border border-[#F5A623]'
                                : 'bg-[#F8F8F8] hover:bg-gray-100 border border-transparent'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                  isSelected
                                    ? 'border-[#F5A623]'
                                    : 'border-gray-300'
                                }`}
                              >
                                {isSelected && (
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                                )}
                              </span>
                              <span className="text-[12px] text-gray-800 leading-snug">
                                {opt}
                              </span>
                            </div>

                            {isSelected && (
                              <div
                                className="mt-3 pl-8"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {preview ? (
                                  <div className="relative inline-block">
                                    <img
                                      src={preview}
                                      alt={opt}
                                      onClick={() => setLightboxImage(preview)}
                                      className="w-28 h-20 object-cover rounded-xl border border-gray-200 cursor-pointer"
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setUploadedDocs((prev) => {
                                          const next = { ...prev };
                                          delete next[doc.key];
                                          return next;
                                        })
                                      }
                                      className="w-5 h-5 rounded-full bg-[#FCEBF3] text-[#D81B60] flex items-center justify-center shadow-2xs cursor-pointer"
                                      style={{
                                        position: 'absolute',
                                        top: '-6px',
                                        right: '-6px',
                                      }}
                                    >
                                      <X size={11} strokeWidth={2.5} />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => openCamera(doc.key, opt)}
                                    className="w-full h-[46px] rounded-xl bg-white hover:bg-gray-50 border border-[#F5A623]/50 px-3.5 flex items-center justify-between transition cursor-pointer"
                                  >
                                    <span className="text-[12px] font-medium text-[#F5A623]">
                                      Ambil Gambar
                                    </span>
                                    <span className="w-7 h-7 rounded-full bg-[#FCE9C5] text-[#F5A623] flex items-center justify-center">
                                      <Camera size={15} />
                                    </span>
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              return (
                <CompactDocUploadCard
                  key={doc.key}
                  title={cardTitle}
                  subtitle={doc.subtitle}
                  preview={uploadedDocs[doc.key]}
                  onUploadClick={() => openCamera(doc.key, cardTitle)}
                  onPreviewClick={() =>
                    uploadedDocs[doc.key] &&
                    setLightboxImage(uploadedDocs[doc.key])
                  }
                  onRemoveClick={() =>
                    setUploadedDocs((prev) => {
                      const next = { ...prev };
                      delete next[doc.key];
                      return next;
                    })
                  }
                />
              );
            })}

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
                <span className="text-[12px] text-gray-800 leading-relaxed">
                  Saya menyatakan bahwa seluruh data dan dokumen yang saya unggah
                  adalah benar, lengkap, dan sesuai dengan kondisi sebenarnya.
                  Saya bertanggung jawab penuh atas keabsahan informasi tersebut.
                </span>
              </label>
            </div>
          </div>
        </div>

        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-5">
          <button
            type="button"
            disabled={!isFormComplete}
            onClick={handleNextAfterUpload}
            className={`w-full h-[46px] rounded-xl font-semibold text-[14px] text-white transition cursor-pointer ${
              isFormComplete
                ? 'bg-[#F5A623] hover:bg-[#e59819]'
                : 'bg-[#D6D6D6] cursor-not-allowed'
            }`}
          >
            {isVehicleInspectionFlow
              ? 'Lanjut Inspeksi Kendaraan'
              : 'Lanjutkan'}
          </button>
        </div>

        {/* Bottom Sheet Unggah Formulir */}
        {showLkkbSheet && (
          <div className="fixed inset-0 bg-black/55 z-50 flex items-end md:items-center justify-center">
            <div className="w-full max-w-md bg-white rounded-t-3xl md:rounded-2xl p-5">
              <div className="w-9 h-1 bg-gray-200 rounded-full mx-auto mb-3" />
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-[15.5px] font-bold text-gray-900">
                    Unggah Formulir LKKB
                  </h3>
                  <p className="text-[12px] text-gray-500 mt-0.5">
                    Pastikan formulir sudah ditandatangani dan dibubuhi materai
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLkkbSheet(null)}
                  className="p-1 text-gray-800 cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    const targetKey = showLkkbSheet;
                    setShowLkkbSheet(null);
                    openScanFormulir(targetKey);
                  }}
                  className="w-full rounded-2xl p-3.5 text-left flex items-center justify-between gap-3 bg-white hover:bg-[#FFF9EE] border border-[#F5A623] transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[#FFF4E0] text-[#F5A623] flex items-center justify-center shrink-0">
                      <ScanLine size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-bold text-gray-900">
                        Scan Dokumen
                      </p>
                      <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                        Foto tiap halaman, file akan otomatis digabung menjadi
                        satu PDF
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gray-700 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => pdfInputRef.current?.click()}
                  className="w-full rounded-2xl p-3.5 text-left flex items-center justify-between gap-3 bg-white hover:bg-gray-50 border border-gray-200 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[#FFF4E0] text-[#F5A623] flex items-center justify-center shrink-0">
                      <FileText size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-bold text-gray-900">
                        Pilih File PDF
                      </p>
                      <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                        Unggah File PDF dari perangkat Anda. Maksimal 10 MB
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gray-700 shrink-0" />
                </button>

                <input
                  ref={pdfInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handlePdfSelect}
                  className="hidden"
                />
              </div>

              <div className="text-center pt-5 pb-1">
                <p className="text-[12px] text-gray-600 mb-1">
                  Belum punya formulir ?
                </p>
                <button
                  type="button"
                  onClick={() => handleDownloadTemplate('TEMPLATE LKKB')}
                  className="text-[12.5px] font-semibold text-[#F5A623] underline cursor-pointer"
                >
                  Unduh Template LKKB
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Lightbox Pratinjau Foto + Timestamp & Lokasi */}
        {lightboxImage && (
          <div className="fixed inset-0 bg-black/65 z-50 flex items-center justify-center px-5">
            <div className="w-full max-w-sm">
              <div className="flex justify-end mb-2.5">
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  className="w-9 h-9 rounded-full bg-white text-gray-800 flex items-center justify-center shadow-md cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="relative rounded-xl overflow-hidden bg-white shadow-xl">
                <img
                  src={lightboxImage}
                  alt="Pratinjau Dokumen"
                  className="w-full h-56 object-cover"
                />
                <div className="bg-black/60 text-white px-3.5 py-2 text-[10.5px] leading-snug">
                  <p>01 Mei 2026 10:47:35</p>
                  <p>DKI Jakarta Kota Jakarta Pusat Sawah Besar</p>
                  <p>6°35.25489&apos;S 106°4955.7278&apos;E</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal Konfirmasi sebelum ke Data Penerima Santunan */}
        {showDocConfirmModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-5">
            <div className="w-full max-w-[330px] bg-white rounded-3xl p-6 text-center shadow-xl">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full border-[3px] border-[#D81B60] flex items-center justify-center">
                <span className="text-[28px] font-bold text-[#F5A623] leading-none">
                  i
                </span>
              </div>

              <h3 className="text-[16.5px] font-bold text-gray-900 mb-2">
                Konfirmasi
              </h3>

              <p className="text-[12.5px] text-gray-700 leading-relaxed">
                Sebelum melanjutkan,
                <br />
                pastikan data yang diunggah sudah benar.
              </p>
              <p className="text-[12.5px] text-gray-700 mt-3 mb-6">
                Lanjut atur penerima santunan?
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setShowDocConfirmModal(false)}
                  className="h-[42px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[13.5px] transition cursor-pointer"
                >
                  Kembali
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowDocConfirmModal(false);
                    setStep('beneficiary');
                  }}
                  className="h-[42px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[13.5px] transition cursor-pointer"
                >
                  Lanjut
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ==========================================================================
   * STEP 4: DATA PENERIMA SANTUNAN
   * ======================================================================== */
  if (step === 'beneficiary') {
    const isBeneficiaryReady =
      recipientType === 'Tertanggung' ||
      (recipientType === 'Ahli Waris' &&
        (useExistingHeir === 'yes' ||
          (useExistingHeir === 'change' &&
            customHeirName.trim() !== '' &&
            customHeirRelation !== '')));

    return (
      <div className="min-h-[calc(100dvh-64px)] bg-[#F7F7F7] flex flex-col justify-between pb-6">
        <div>
          <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
            <div className="max-w-3xl mx-auto px-4 md:px-6 h-13 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep('upload_docs')}
                className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-[16px] font-bold text-gray-900">
                Data Penerima Santunan
              </h1>
            </div>
          </header>

          <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 space-y-3">
            <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
              <p className="text-[13px] font-medium text-gray-900 mb-3">
                Siapa yang akan menjadi penerima santunan?
              </p>

              <div className="flex items-center gap-8">
                {(['Tertanggung', 'Ahli Waris'] as const).map((opt) => {
                  const isSelected = recipientType === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setRecipientType(opt);
                        if (opt === 'Ahli Waris' && !useExistingHeir) {
                          setUseExistingHeir('yes');
                        }
                      }}
                      className="flex items-center gap-2.5 cursor-pointer"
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
                      <span className="text-[13.5px] text-gray-900">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {recipientType === 'Tertanggung' && (
              <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
                <h3 className="text-[13.5px] font-bold text-gray-900 mb-2.5">
                  Informasi Tertanggung
                </h3>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-gray-500">Nama Lengkap</span>
                  <span className="font-semibold text-gray-900">
                    Wahyu Nugroho
                  </span>
                </div>
              </div>
            )}

            {recipientType === 'Ahli Waris' && (
              <>
                <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
                  <h3 className="text-[13.5px] font-bold text-gray-900 mb-2.5">
                    Informasi Ahli Waris
                  </h3>
                  <div className="space-y-2 text-[12.5px]">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Nama Lengkap</span>
                      <span className="font-semibold text-gray-900">
                        Purnomo
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">
                        Hubungan dengan Tertanggung
                      </span>
                      <span className="font-semibold text-gray-900">
                        Orang tua
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
                  <p className="text-[13px] font-medium text-gray-900 mb-3">
                    Gunakan Ahli Waris ini?
                  </p>
                  <div className="flex items-center gap-8">
                    <button
                      type="button"
                      onClick={() => setUseExistingHeir('yes')}
                      className="flex items-center gap-2.5 cursor-pointer"
                    >
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          useExistingHeir === 'yes'
                            ? 'border-[#F5A623]'
                            : 'border-gray-300'
                        }`}
                      >
                        {useExistingHeir === 'yes' && (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                        )}
                      </span>
                      <span className="text-[13.5px] text-gray-900">Ya</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setUseExistingHeir('change')}
                      className="flex items-center gap-2.5 cursor-pointer"
                    >
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          useExistingHeir === 'change'
                            ? 'border-[#F5A623]'
                            : 'border-gray-300'
                        }`}
                      >
                        {useExistingHeir === 'change' && (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                        )}
                      </span>
                      <span className="text-[13.5px] text-gray-900">
                        Ganti Ahli Waris
                      </span>
                    </button>
                  </div>
                </div>

                {useExistingHeir === 'change' && (
                  <div className="space-y-3 pt-1">
                    <h3 className="text-[13.5px] font-semibold text-gray-900">
                      Data Ahli Waris lain
                    </h3>

                    <FloatingInput
                      label="Nama Ahli Waris"
                      value={customHeirName}
                      onChange={setCustomHeirName}
                      required
                    />

                    <FloatingSelectField
                      label="Hubungan dengan Tertanggung"
                      value={customHeirRelation}
                      options={HEIR_RELATION_OPTIONS}
                      onChange={setCustomHeirRelation}
                      required
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-6">
          <button
            type="button"
            disabled={!isBeneficiaryReady}
            onClick={() => setStep('bank_account')}
            className={`w-full h-[46px] rounded-xl font-semibold text-[14px] text-white transition cursor-pointer ${
              isBeneficiaryReady
                ? 'bg-[#F5A623] hover:bg-[#e59819]'
                : 'bg-[#D6D6D6] cursor-not-allowed'
            }`}
          >
            Masukkan Data Rekening
          </button>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * STEP 5: MASUKKAN DATA REKENING + MODAL KONFIRMASI & SUKSES AKHIR
   * ======================================================================== */
  const beneficiaryDisplayName =
    recipientType === 'Tertanggung'
      ? 'Wahyu Nugroho'
      : useExistingHeir === 'change'
      ? customHeirName
      : 'Purnomo';

  const beneficiaryRelation =
    recipientType === 'Ahli Waris'
      ? useExistingHeir === 'change'
        ? customHeirRelation
        : 'Orang tua'
      : '';

  const isBankReady = bankName !== '' && accountNumber.trim().length >= 6;

  return (
    <div className="min-h-[calc(100dvh-64px)] bg-[#F7F7F7] flex flex-col justify-between pb-6">
      <div>
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-3xl mx-auto px-4 md:px-6 h-13 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStep('beneficiary')}
              className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-[16px] font-bold text-gray-900">
              Masukkan Data Rekening
            </h1>
          </div>
        </header>

        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-4 space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
            <h3 className="text-[13.5px] font-bold text-gray-900 mb-3">
              Informasi Penerima Santunan
            </h3>
            <div className="space-y-2.5 text-[12.5px]">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Penerima Santunan</span>
                <span className="font-semibold text-gray-900">
                  {recipientType}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Nama Lengkap</span>
                <span className="font-semibold text-gray-900">
                  {beneficiaryDisplayName}
                </span>
              </div>
              {recipientType === 'Ahli Waris' && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">
                    Hubungan dengan Tertanggung
                  </span>
                  <span className="font-semibold text-gray-900">
                    {beneficiaryRelation}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-[13.5px] font-bold text-gray-900">
              Nomor Rekening
            </h3>

            <FloatingSelectField
              label="Nama Bank"
              value={bankName}
              options={BANK_OPTIONS}
              onChange={setBankName}
              required
            />

            <FloatingInput
              label="Nomor Rekening"
              inputMode="numeric"
              value={accountNumber}
              onChange={(v) => setAccountNumber(v.replace(/\D/g, ''))}
              required
            />

            <div className="flex items-start gap-2.5 pt-1">
              <span className="w-4.5 h-4.5 rounded-full bg-[#B71C1C] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                i
              </span>
              <p className="text-[12px] italic text-gray-800 leading-snug">
                {recipientType === 'Ahli Waris'
                  ? 'Pastikan rekening yang dimasukkan merupakan rekening dari Ahli Waris diatas.'
                  : 'Pastikan rekening yang dimasukkan merupakan rekening dari Tertanggung.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl w-full mx-auto px-4 md:px-6 pt-6">
        <button
          type="button"
          disabled={!isBankReady}
          onClick={() => setBankModalState('confirm')}
          className={`w-full h-[46px] rounded-xl font-semibold text-[14px] text-white transition cursor-pointer ${
            isBankReady
              ? 'bg-[#F5A623] hover:bg-[#e59819]'
              : 'bg-[#D6D6D6] cursor-not-allowed'
          }`}
        >
          Simpan Data Rekening
        </button>
      </div>

      {bankModalState === 'confirm' && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-5">
          <div className="w-full max-w-[330px] bg-white rounded-3xl p-6 text-center shadow-xl">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-[3px] border-[#D81B60] flex items-center justify-center">
              <span className="text-[28px] font-bold text-[#F5A623] leading-none">
                i
              </span>
            </div>

            <h3 className="text-[16.5px] font-bold text-gray-900 mb-2">
              Konfirmasi
            </h3>

            <p className="text-[12.5px] text-gray-700 leading-relaxed">
              Pastikan data rekening penerima santunan sudah benar.
            </p>
            <p className="text-[12.5px] text-gray-700 mt-3 mb-6">
              Lanjut kirim Pengajuan Klaim?
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setBankModalState('none')}
                className="h-[42px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[13.5px] transition cursor-pointer"
              >
                Kembali
              </button>
              <button
                type="button"
                onClick={() => setBankModalState('success')}
                className="h-[42px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[13.5px] transition cursor-pointer"
              >
                Kirim
              </button>
            </div>
          </div>
        </div>
      )}

      {bankModalState === 'success' && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-5">
          <div className="w-full max-w-[330px] bg-white rounded-3xl p-6 text-center shadow-xl">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-[3px] border-[#D81B60] flex items-center justify-center">
              <Check size={30} className="text-[#F5A623]" strokeWidth={2.8} />
            </div>

            <h3 className="text-[16.5px] font-bold text-gray-900 mb-2.5">
              Pengajuan Klaim Terkirim
            </h3>

            <p className="text-[12.5px] text-gray-700 leading-relaxed">
              Mohon untuk segera mengirimkan Dokumen Asli ke alamat kantor ACA :
            </p>

            <p className="text-[12.5px] font-bold text-gray-900 leading-snug mt-3 mb-6">
              Wisma Asia Lt 10,12–15 Jl. Let. Jend. S.Parman Kav 79 Slipi,
              Jakarta.
            </p>

            <button
              type="button"
              onClick={() => router.push('/klaim/status')}
              className="px-6 h-[42px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[13.5px] transition cursor-pointer"
            >
              Lihat Klaim Saya
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * SUB-COMPONENTS
 * ========================================================================== */

function CompactDocUploadCard({
  title,
  subtitle,
  preview,
  onUploadClick,
  onPreviewClick,
  onRemoveClick,
}: {
  title: string;
  subtitle?: string;
  preview?: string;
  onUploadClick: () => void;
  onPreviewClick: () => void;
  onRemoveClick: () => void;
}) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
      <h3 className="text-[13.5px] font-semibold text-gray-900 leading-snug">
        {title}
      </h3>
      {subtitle && (
        <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
          {subtitle}
        </p>
      )}

      <div className="mt-3">
        {preview ? (
          <div className="relative inline-block">
            <img
              src={preview}
              alt={title}
              onClick={onPreviewClick}
              className="w-28 h-20 object-cover rounded-xl border border-gray-200 cursor-pointer"
            />
            <button
              type="button"
              onClick={onRemoveClick}
              className="w-5 h-5 rounded-full bg-[#FCEBF3] text-[#D81B60] flex items-center justify-center shadow-2xs cursor-pointer"
              style={{ position: 'absolute', top: '-6px', right: '-6px' }}
            >
              <X size={11} strokeWidth={2.5} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onUploadClick}
            className="w-full h-[50px] rounded-xl bg-[#FFF6E5] hover:bg-[#ffefd1] border border-[#F5A623]/40 px-4 flex items-center justify-between transition cursor-pointer"
          >
            <span className="text-[12.5px] font-medium text-[#F5A623]">
              Ambil Gambar
            </span>
            <span className="w-8 h-8 rounded-full bg-[#FCE9C5] text-[#F5A623] flex items-center justify-center">
              <Camera size={16} />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

function FloatingInput({
  label,
  value,
  onChange,
  inputMode,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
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
        type="text"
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
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
  required?: boolean;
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

export default function KlaimPolisPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F7F7]" />}>
      <KlaimPolisContent />
    </Suspense>
  );
}