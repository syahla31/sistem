import { BenefitItem, ExclusionGroup } from './mockAccidentProducts';

export type PolicyMainTab = 'diajukan' | 'aktif' | 'kedaluwarsa';
export type PolicySubStatus =
  | 'Permohonan Asuransi'
  | 'Permohonan Diterima'
  | 'Permohonan Ditolak'
  | 'Aktif'
  | 'Kedaluwarsa';

export interface PolicyItem {
  id: string;
  tab: PolicyMainTab;
  status: PolicySubStatus;
  productName: string;
  provider: string;
  providerLogo: string;
  category: 'Asuransi Kendaraan' | 'Asuransi Kecelakaan' | 'Asuransi Perjalanan';
  period: string;
  coverageType: string;
  price: number;
  validUntil: string;
  statusNote?: string;
  extensions?: string[];
  transaction?: {
    number: string;
    totalPayment: number;
    method: string;
    transactionTime: string;
    paymentTime: string;
  };
  insured: {
    name: string;
    nik: string;
    birthDate: string;
    phone: string;
    email: string;
    gender: string;
    address: string;
  };
  vehicle?: {
    type: string;
    brand: string;
    series: string;
    model: string;
    year: string;
    plateNumber: string;
    chassisNumber: string;
    engineNumber: string;
    color: string;
    usage: string;
    accessories: string;
  };
  trip?: {
    destination: string;
    duration: string;
    startDate: string;
    endDate: string;
  };
  beneficiary?: {
    name: string;
    relation: string;
  };
  benefits: BenefitItem[];
  exclusions: ExclusionGroup[];
  claimSteps: string[];
  claimRules: string[];
}

const DEFAULT_EXCLUSIONS: ExclusionGroup[] = [
  {
    title: 'Penyakit atau kondisi medis tertentu',
    items: [
      'Cedera atau kematian akibat penyakit, bukan kecelakaan.',
      'Serangan jantung, stroke, epilepsi, atau gangguan mental.',
      'Infeksi bakteri atau virus (kecuali akibat luka kecelakaan yang ditanggung).',
      'Kehamilan, melahirkan, keguguran, atau komplikasi kehamilan.',
    ],
  },
  {
    title: 'Tindakan yang Melanggar Hukum',
    items: [
      'Olahraga ekstrem (paralayang, balap motor/mobil, panjat tebing, skydiving, scuba diving, dll).',
      'Latihan militer, operasi perang, pemberontakan, atau kerusuhan bersenjata.',
    ],
  },
  {
    title: 'Kondisi lainnya',
    items: [
      'Peserta meninggal atau mengalami cacat tetap akibat bunuh diri atau melakukan tindakan kriminal / melawan hukum atau euthanasia.',
      'Klaim diajukan Peserta atau Ahli Waris dengan menggunakan dokumen atau alat bukti palsu, atau itikad tidak baik, atau dusta atau tipuan untuk memperoleh pembayaran santunan.',
    ],
  },
];

const DEFAULT_CLAIM_STEPS = [
  'Siapkan dokumen – dokumen yang dibutuhkan.',
  'Pilih polis yang akan diklaim, kemudian klik “Ajukan Klaim”.',
  'Pilih salah satu manfaat yang ingin diklaim.',
  'Isi dan lengkapi formulir klaim yang disediakan.',
  'Selanjutnya, klik “Kirim Pengajuan Klaim”',
];

const DEFAULT_CLAIM_RULES = [
  'Klaim diajukan maksimal dalam waktu 30 (tiga puluh) hari kalender setelah tanggal terjadinya musibah.',
  'Pembayaran santunan dilakukan dalam waktu 10 (sepuluh) hari kerja setelah pengajuan dan semua dokumen klaim dilengkapi dan santunan klaim dinyatakan dapat dibayarkan.',
  'Asuransi ini hanya bisa dilakukan satu kali klaim.',
  'Periode asuransi akan otomatis berakhir jika salah satu benefit atau santunan dibayar ke peserta asuransi.',
];

const DEFAULT_ACCIDENT_BENEFITS: BenefitItem[] = [
  { risk: 'Meninggal dunia karena kecelakaan lalu lintas dan non lalu lintas', compensation: 'Rp 25.000.000' },
  { risk: 'Meninggal dunia bukan karena kecelakaan lalu lintas dan non lalu lintas', compensation: 'Rp 10.000.000' },
  { risk: 'Cacat Tetap total karena kecelakaan lalu lintas dan non lalu lintas', compensation: 'Rp 25.000.000' },
  { risk: 'Biaya perawatan atau pengobatan akibat kecelakaan lalu lintas', compensation: 'Rp 5.000.000' },
];

export const MOCK_POLICIES: PolicyItem[] = [
  // TAB: DIAJUKAN
  {
    id: 'pol-001',
    tab: 'diajukan',
    status: 'Permohonan Asuransi',
    productName: 'Otomate Solitaire',
    provider: 'ACA Asuransi',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Kendaraan',
    period: '1 Tahun',
    coverageType: 'TLO (Total Lost Only)',
    price: 6820000,
    validUntil: '-',
    statusNote:
      'Permohonan Asuransi Kendaraan Anda sedang dalam proses verifikasi dokumen oleh pihak asuransi. Mohon menunggu maksimal 1×24 jam hari kerja.',
    extensions: [
      'Terorisme',
      'Banjir termasuk angin topan',
      'Huru hara',
    ],
    insured: {
      name: 'Wahyu Nugroho',
      nik: '3272123654789654',
      birthDate: '01 Januari 1990',
      phone: '081325478965',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Krekot No 20, Sawah Besar, Jakarta Pusat, DKI Jakarta',
    },
    vehicle: {
      type: 'SEDAN',
      brand: 'TOYOTA',
      series: 'TOYOTA INNOVA',
      model: 'ALL NEW KIJANG INNOVA G 2.4 A/T DIESEL',
      year: '2023',
      plateNumber: 'B1234DE',
      chassisNumber: 'MHJ1268172687',
      engineNumber: '98437298372983',
      color: 'Hitam',
      usage: 'PRIBADI',
      accessories: 'LAYAK JALAN',
    },
    benefits: [
      { risk: 'Kerugian total akibat kecelakaan atau pencurian (TLO)', compensation: 'Sesuai Harga Pertanggungan' },
      { risk: 'Tanggung jawab hukum pihak ketiga (TPL)', compensation: 'Rp 25.000.000' },
      { risk: 'Banjir, angin topan, badai, dan tanah longsor', compensation: 'Sesuai Harga Pertanggungan' },
      { risk: 'Kecelakaan diri pengemudi dan penumpang', compensation: 'Rp 10.000.000' },
    ],
    exclusions: DEFAULT_EXCLUSIONS,
    claimSteps: DEFAULT_CLAIM_STEPS,
    claimRules: DEFAULT_CLAIM_RULES,
  },
  {
    id: 'pol-002',
    tab: 'diajukan',
    status: 'Permohonan Diterima',
    productName: 'Otomate Solitaire',
    provider: 'ACA Asuransi',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Kendaraan',
    period: '1 Tahun',
    coverageType: 'TLO (Total Lost Only)',
    price: 6820000,
    validUntil: '-',
    statusNote:
      'Permohonan Asuransi Kendaraan Anda telah disetujui. Lanjutkan proses pembayaran premi untuk dapat mengaktifkan polis asuransi kendaraan Anda.\n\nHarap selesaikan pembayaran dalam waktu paling lambat 30 hari setelah permohonan diterima, maka permohonan asuransi kendaraan akan otomatis dibatalkan.',
    extensions: [
      'Terorisme',
      'Banjir termasuk angin topan',
      'Huru hara',
    ],
    insured: {
      name: 'Wahyu Nugroho',
      nik: '3272123654789654',
      birthDate: '01 Januari 1990',
      phone: '081325478965',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Krekot No 20, Sawah Besar, Jakarta Pusat, DKI Jakarta',
    },
    vehicle: {
      type: 'SEDAN',
      brand: 'TOYOTA',
      series: 'TOYOTA INNOVA',
      model: 'ALL NEW KIJANG INNOVA G 2.4 A/T DIESEL',
      year: '2023',
      plateNumber: 'B1234DE',
      chassisNumber: 'MHJ1268172687',
      engineNumber: '98437298372983',
      color: 'Hitam',
      usage: 'PRIBADI',
      accessories: 'LAYAK JALAN',
    },
    benefits: [
      { risk: 'Kerugian total akibat kecelakaan atau pencurian (TLO)', compensation: 'Sesuai Harga Pertanggungan' },
      { risk: 'Tanggung jawab hukum pihak ketiga (TPL)', compensation: 'Rp 25.000.000' },
      { risk: 'Banjir, angin topan, badai, dan tanah longsor', compensation: 'Sesuai Harga Pertanggungan' },
      { risk: 'Kecelakaan diri pengemudi dan penumpang', compensation: 'Rp 10.000.000' },
    ],
    exclusions: DEFAULT_EXCLUSIONS,
    claimSteps: DEFAULT_CLAIM_STEPS,
    claimRules: DEFAULT_CLAIM_RULES,
  },
  {
    id: 'pol-003',
    tab: 'diajukan',
    status: 'Permohonan Ditolak',
    productName: 'Otomate Solitaire',
    provider: 'ACA Asuransi',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Kendaraan',
    period: '1 Tahun',
    coverageType: 'TLO (Total Lost Only)',
    price: 6820000,
    validUntil: '-',
    statusNote:
      'Mohon maaf, Permohonan Asuransi Kendaraan Anda ditolak karena foto kendaraan tampak depan dan STNK tidak terbaca dengan jelas. Silakan ajukan ulang dengan foto dokumen yang lebih jelas.',
    extensions: [
      'Terorisme',
      'Banjir termasuk angin topan',
      'Huru hara',
    ],
    insured: {
      name: 'Wahyu Nugroho',
      nik: '3272123654789654',
      birthDate: '01 Januari 1990',
      phone: '081325478965',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Krekot No 20, Sawah Besar, Jakarta Pusat, DKI Jakarta',
    },
    vehicle: {
      type: 'SEDAN',
      brand: 'TOYOTA',
      series: 'TOYOTA INNOVA',
      model: 'ALL NEW KIJANG INNOVA G 2.4 A/T DIESEL',
      year: '2023',
      plateNumber: 'B1234DE',
      chassisNumber: 'MHJ1268172687',
      engineNumber: '98437298372983',
      color: 'Hitam',
      usage: 'PRIBADI',
      accessories: 'LAYAK JALAN',
    },
    benefits: [
      { risk: 'Kerugian total akibat kecelakaan atau pencurian (TLO)', compensation: 'Sesuai Harga Pertanggungan' },
      { risk: 'Tanggung jawab hukum pihak ketiga (TPL)', compensation: 'Rp 25.000.000' },
    ],
    exclusions: DEFAULT_EXCLUSIONS,
    claimSteps: DEFAULT_CLAIM_STEPS,
    claimRules: DEFAULT_CLAIM_RULES,
  },

  // TAB: AKTIF
  {
    id: 'pol-004',
    tab: 'aktif',
    status: 'Aktif',
    productName: 'Otomate Solitaire',
    provider: 'ACA Asuransi',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Kendaraan',
    period: '1 Tahun',
    coverageType: 'TLO (Total Lost Only)',
    price: 6820000,
    validUntil: '10 Oktober 2026',
    extensions: [
      'Terorisme',
      'Banjir termasuk angin topan',
      'Huru hara',
    ],
    transaction: {
      number: '384323273452716',
      totalPayment: 6820000,
      method: 'QRIS',
      transactionTime: '10/10/2025 11:00',
      paymentTime: '10/10/2025 15:00',
    },
    insured: {
      name: 'Wahyu Nugroho',
      nik: '3272123654789654',
      birthDate: '01 Januari 1990',
      phone: '081325478965',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Krekot No 20, Sawah Besar, Jakarta Pusat, DKI Jakarta',
    },
    vehicle: {
      type: 'SEDAN',
      brand: 'TOYOTA',
      series: 'TOYOTA INNOVA',
      model: 'ALL NEW KIJANG INNOVA G 2.4 A/T DIESEL',
      year: '2023',
      plateNumber: 'B1234DE',
      chassisNumber: 'MHJ1268172687',
      engineNumber: '98437298372983',
      color: 'Hitam',
      usage: 'PRIBADI',
      accessories: 'LAYAK JALAN',
    },
    benefits: [
      { risk: 'Kerugian total akibat kecelakaan atau pencurian (TLO)', compensation: 'Sesuai Harga Pertanggungan' },
      { risk: 'Tanggung jawab hukum pihak ketiga (TPL)', compensation: 'Rp 25.000.000' },
      { risk: 'Banjir, angin topan, badai, dan tanah longsor', compensation: 'Sesuai Harga Pertanggungan' },
      { risk: 'Kecelakaan diri pengemudi dan penumpang', compensation: 'Rp 10.000.000' },
    ],
    exclusions: DEFAULT_EXCLUSIONS,
    claimSteps: DEFAULT_CLAIM_STEPS,
    claimRules: DEFAULT_CLAIM_RULES,
  },
  {
    id: 'pol-005',
    tab: 'aktif',
    status: 'Aktif',
    productName: 'ACAFriendly',
    provider: 'ACA Asuransi',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Perjalanan',
    period: '5 Hari',
    coverageType: 'Domestik',
    price: 5000,
    validUntil: '10 November 2026',
    transaction: {
      number: '384323273452719',
      totalPayment: 5000,
      method: 'QRIS',
      transactionTime: '05/11/2025 09:00',
      paymentTime: '05/11/2025 09:05',
    },
    insured: {
      name: 'Wahyu Nugroho',
      nik: '3272123654789654',
      birthDate: '01 Januari 1990',
      phone: '081325478965',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Krekot No 20, Sawah Besar, Jakarta Pusat, DKI Jakarta',
    },
    trip: {
      destination: 'Jakarta',
      duration: '5 Hari',
      startDate: '06 November 2026',
      endDate: '10 November 2026',
    },
    beneficiary: {
      name: 'Purnama',
      relation: 'Orang Tua',
    },
    benefits: [
      { risk: 'Kematian dan cacat tetap akibat kecelakaan', compensation: 'Rp 5.000.000' },
      { risk: 'Biaya medis akibat kecelakaan', compensation: 'Rp 500.000' },
      { risk: 'Kehilangan Deposit atau Pembatalan Perjalanan', compensation: 'Rp 200.000' },
      { risk: 'Kehilangan bagasi dan barang-barang pribadi', compensation: 'Rp 300.000' },
    ],
    exclusions: DEFAULT_EXCLUSIONS,
    claimSteps: DEFAULT_CLAIM_STEPS,
    claimRules: DEFAULT_CLAIM_RULES,
  },
  {
    id: 'pol-008',
    tab: 'aktif',
    status: 'Aktif',
    productName: 'SmartCare',
    provider: 'ACA Asuransi',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Kecelakaan',
    period: '1 Tahun',
    coverageType: 'Kecelakaan Diri',
    price: 25000,
    validUntil: '30 November 2027',
    transaction: {
      number: '384323273452721',
      totalPayment: 25000,
      method: 'QRIS',
      transactionTime: '30/11/2026 09:30',
      paymentTime: '30/11/2026 09:32',
    },
    insured: {
      name: 'Wahyu Nugroho',
      nik: '3272123654789654',
      birthDate: '01 Januari 1990',
      phone: '081325478965',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Krekot No 20, Sawah Besar, Jakarta Pusat, DKI Jakarta',
    },
    beneficiary: {
      name: 'Purnomo',
      relation: 'Orang Tua',
    },
    benefits: DEFAULT_ACCIDENT_BENEFITS,
    exclusions: DEFAULT_EXCLUSIONS,
    claimSteps: DEFAULT_CLAIM_STEPS,
    claimRules: DEFAULT_CLAIM_RULES,
  },
  {
    id: 'pol-009',
    tab: 'aktif',
    status: 'Aktif',
    productName: 'SmartCare Proteksi Plus',
    provider: 'ACA Asuransi',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Kecelakaan',
    period: '1 Tahun',
    coverageType: 'Kecelakaan Diri',
    price: 50000,
    validUntil: '15 Desember 2027',
    transaction: {
      number: '384323273452722',
      totalPayment: 50000,
      method: 'BCA',
      transactionTime: '30/11/2026 10:15',
      paymentTime: '30/11/2026 10:18',
    },
    insured: {
      name: 'Wahyu Nugroho',
      nik: '3272123654789654',
      birthDate: '01 Januari 1990',
      phone: '081325478965',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Krekot No 20, Sawah Besar, Jakarta Pusat, DKI Jakarta',
    },
    beneficiary: {
      name: 'Purnomo',
      relation: 'Orang Tua',
    },
    benefits: DEFAULT_ACCIDENT_BENEFITS,
    exclusions: DEFAULT_EXCLUSIONS,
    claimSteps: DEFAULT_CLAIM_STEPS,
    claimRules: DEFAULT_CLAIM_RULES,
  },

  // TAB: KEDALUWARSA
  {
    id: 'pol-006',
    tab: 'kedaluwarsa',
    status: 'Kedaluwarsa',
    productName: 'SmartCare',
    provider: 'ACA Asuransi',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Kecelakaan',
    period: '1 Bulan',
    coverageType: 'Kecelakaan Diri',
    price: 2000,
    validUntil: '21 November 2025',
    transaction: {
      number: '384323273452718',
      totalPayment: 2000,
      method: 'QRIS',
      transactionTime: '21/10/2025 14:00',
      paymentTime: '21/10/2025 14:02',
    },
    insured: {
      name: 'Wahyu Nugroho',
      nik: '3272123654789654',
      birthDate: '01 Januari 1990',
      phone: '081325478965',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Krekot No 20, Sawah Besar, Jakarta Pusat, DKI Jakarta',
    },
    beneficiary: {
      name: 'Purnama',
      relation: 'Orang Tua',
    },
    benefits: [
      { risk: 'Meninggal dunia karena kecelakaan lalu lintas', compensation: 'Rp 5.000.000' },
      { risk: 'Cacat permanen akibat kecelakaan', compensation: 'Rp 5.000.000' },
      { risk: 'Biaya perawatan medis akibat kecelakaan', compensation: 'Rp 500.000' },
    ],
    exclusions: DEFAULT_EXCLUSIONS,
    claimSteps: DEFAULT_CLAIM_STEPS,
    claimRules: DEFAULT_CLAIM_RULES,
  },
  {
    id: 'pol-007',
    tab: 'kedaluwarsa',
    status: 'Kedaluwarsa',
    productName: 'ACAFriendly',
    provider: 'ACA Asuransi',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Perjalanan',
    period: '5 Hari',
    coverageType: 'Domestik',
    price: 5000,
    validUntil: '10 Desember 2025',
    transaction: {
      number: '384323273452720',
      totalPayment: 5000,
      method: 'QRIS',
      transactionTime: '05/12/2025 11:00',
      paymentTime: '05/12/2025 11:05',
    },
    insured: {
      name: 'Wahyu Nugroho',
      nik: '3272123654789654',
      birthDate: '01 Januari 1990',
      phone: '081325478965',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Krekot No 20, Sawah Besar, Jakarta Pusat, DKI Jakarta',
    },
    trip: {
      destination: 'Jakarta',
      duration: '5 Hari',
      startDate: '06 Desember 2025',
      endDate: '10 Desember 2025',
    },
    beneficiary: {
      name: 'Purnama',
      relation: 'Orang Tua',
    },
    benefits: [
      { risk: 'Kematian dan cacat tetap akibat kecelakaan', compensation: 'Rp 5.000.000' },
      { risk: 'Biaya medis akibat kecelakaan', compensation: 'Rp 500.000' },
      { risk: 'Kehilangan Deposit atau Pembatalan Perjalanan', compensation: 'Rp 200.000' },
      { risk: 'Kehilangan bagasi dan barang-barang pribadi', compensation: 'Rp 300.000' },
    ],
    exclusions: DEFAULT_EXCLUSIONS,
    claimSteps: DEFAULT_CLAIM_STEPS,
    claimRules: DEFAULT_CLAIM_RULES,
  },
];