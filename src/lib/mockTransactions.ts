export type TransactionStatus = 'belum_bayar' | 'berhasil' | 'dibatalkan';
export type InsuranceCategory =
  | 'Asuransi Kendaraan'
  | 'Asuransi Kecelakaan'
  | 'Asuransi Perjalanan';

export interface TransactionItem {
  id: string;
  productName: string;
  providerLogo: string;
  category: InsuranceCategory;
  status: TransactionStatus;
  totalPayment: number;
  basePremium: number;
  platformFee: number;
  paymentMethod: string;
  transactionNumber: string;
  transactionTime: string;
  paymentTime?: string;
  cancelTime?: string;
  dueDate?: string;
  policyPeriod: string;
  policyType?: string;
  extensions?: string[];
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
  beneficiary?: {
    name: string;
    relation: string;
  };
  trip?: {
    destination: string;
    duration: string;
    startDate: string;
    endDate: string;
    beneficiaryName: string;
    beneficiaryRelation: string;
  };
}

export const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'trx-001',
    productName: 'Otomate Solitaire',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Kendaraan',
    status: 'belum_bayar',
    totalPayment: 4820000,
    basePremium: 4815000,
    platformFee: 5000,
    paymentMethod: 'QRIS',
    transactionNumber: '384323273452716',
    transactionTime: '10/10/2025 11:00',
    dueDate: '10 November 2025 17:00',
    policyPeriod: '1 Tahun',
    policyType: 'TLO (Total Loss Only)',
    extensions: ['Tanggung jawab hukum pihak ketiga'],
    insured: {
      name: 'Wahyu Nugraha',
      nik: '3272013265478965',
      birthDate: '01 Januari 1990',
      phone: '081312365478',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Melati No.23 Senen, Jakarta Pusat 10410',
    },
    vehicle: {
      type: 'SEDAN',
      brand: 'TOYOTA',
      series: 'COROLLA ALTIS',
      model: 'ALL NEW KIJANG INNOVA 2.4 V A/T DIESEL',
      year: '2023',
      plateNumber: 'B 1234 XYZ',
      chassisNumber: 'MHFKT9F36P6012345',
      engineNumber: '2GD1234567',
      color: 'Hitam',
      usage: 'Pribadi',
      accessories: 'LCD, Velg, dll',
    },
  },
  {
    id: 'trx-002',
    productName: 'Otomate Solitaire',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Kendaraan',
    status: 'berhasil',
    totalPayment: 4820000,
    basePremium: 4815000,
    platformFee: 5000,
    paymentMethod: 'QRIS',
    transactionNumber: '384323273452717',
    transactionTime: '10/10/2025 11:00',
    paymentTime: '10/10/2025 15:00',
    policyPeriod: '1 Tahun',
    policyType: 'TLO (Total Loss Only)',
    extensions: ['Tanggung jawab hukum pihak ketiga'],
    insured: {
      name: 'Wahyu Nugraha',
      nik: '3272013265478965',
      birthDate: '01 Januari 1990',
      phone: '081312365478',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Melati No.23 Senen, Jakarta Pusat 10410',
    },
    vehicle: {
      type: 'SEDAN',
      brand: 'TOYOTA',
      series: 'COROLLA ALTIS',
      model: 'ALL NEW KIJANG INNOVA 2.4 V A/T DIESEL',
      year: '2023',
      plateNumber: 'B 1234 XYZ',
      chassisNumber: 'MHFKT9F36P6012345',
      engineNumber: '2GD1234567',
      color: 'Hitam',
      usage: 'Pribadi',
      accessories: 'LCD, Velg, dll',
    },
  },
  {
    id: 'trx-003',
    productName: 'SmartCare',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Kecelakaan',
    status: 'berhasil',
    totalPayment: 2000,
    basePremium: 2000,
    platformFee: 0,
    paymentMethod: 'QRIS',
    transactionNumber: '384323273452718',
    transactionTime: '10/10/2025 11:15',
    paymentTime: '10/10/2025 11:17',
    policyPeriod: '1 Bulan',
    insured: {
      name: 'Wahyu Nugraha',
      nik: '3272013265478965',
      birthDate: '01 Januari 1990',
      phone: '081312365478',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Melati No.23 Senen, Jakarta Pusat 10410',
    },
    beneficiary: {
      name: 'Purnama',
      relation: 'Orang Tua',
    },
  },
  {
    id: 'trx-004',
    productName: 'ACAFriendly',
    providerLogo: '/images/aca.png',
    category: 'Asuransi Perjalanan',
    status: 'dibatalkan',
    totalPayment: 5000,
    basePremium: 5000,
    platformFee: 0,
    paymentMethod: 'QRIS',
    transactionNumber: '384323273452719',
    transactionTime: '10/10/2025 11:00',
    cancelTime: '10/10/2025 15:00',
    policyPeriod: '10 Hari',
    insured: {
      name: 'Wahyu Nugraha',
      nik: '3272013265478965',
      birthDate: '01 Januari 1990',
      phone: '081312365478',
      email: 'wahyu@gmail.com',
      gender: 'Laki-laki',
      address: 'Jl. Melati No.23 Senen, Jakarta Pusat 10410',
    },
    trip: {
      destination: 'Jakarta',
      duration: '10 Hari',
      startDate: '01 November 2025',
      endDate: '10 November 2025',
      beneficiaryName: 'Purnama',
      beneficiaryRelation: 'Orang Tua',
    },
  },
];

export function formatRupiah(amount: number): string {
  return 'Rp ' + amount.toLocaleString('id-ID');
}