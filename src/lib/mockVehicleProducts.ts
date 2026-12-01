export type VehicleCoverageCategory = 'Comprehensive' | 'Total Lost Only (TLO)';

export interface VehicleBenefitRow {
  risk: string;
  coverage: string;
  isCheck?: boolean;
}

export interface VehicleProduct {
  id: string;
  name: string;
  provider: string;
  logo: string;
  coverageBadge: string;
  coverageCategory: VehicleCoverageCategory;
  highlights: string[];
  originalPrice: number;
  discountLabel: string;
  price: number;
  benefits: VehicleBenefitRow[];
  ownRisk: string;
  workshopsCount: string;
}

export const VEHICLE_FORM_OPTIONS = {
  jenis: ['SEDAN', 'MPV', 'SUV', 'HATCHBACK', 'PICK UP'],
  plat: ['B', 'D', 'F', 'H', 'L', 'N', 'AB', 'AD', 'BK'],
  merk: ['TOYOTA', 'HONDA', 'DAIHATSU', 'MITSUBISHI', 'SUZUKI'],
  modelByMerk: {
    TOYOTA: ['TOYOTA INNOVA', 'TOYOTA AVANZA', 'TOYOTA FORTUNER', 'TOYOTA CAMRY'],
    HONDA: ['HONDA CIVIC', 'HONDA CR-V', 'HONDA BRIO', 'HONDA HR-V'],
    DAIHATSU: ['DAIHATSU XENIA', 'DAIHATSU TERIOS', 'DAIHATSU SIGRA'],
    MITSUBISHI: ['MITSUBISHI XPANDER', 'MITSUBISHI PAJERO SPORT'],
    SUZUKI: ['SUZUKI ERTIGA', 'SUZUKI XL7', 'SUZUKI BALENO'],
  } as Record<string, string[]>,
  tipeByModel: {
    'TOYOTA INNOVA': [
      'ALL NEW KIJANG INNOVA G 2.4 A / T DIESEL',
      'ALL NEW KIJANG INNOVA V 2.4 A / T DIESEL',
      'ALL NEW KIJANG INNOVA ZENIX Q HYBRID',
    ],
    default: [
      '1.5 G CVT AUTOMATIC',
      '1.5 E MANUAL',
      '2.0 V LUXURY A/T',
    ],
  } as Record<string, string[]>,
  tahun: ['2026', '2025', '2024', '2023', '2022', '2021', '2020'],
};

export const INSURANCE_COMPANIES = [
  'ACA',
  'Zurich Syariah',
  'Simas Insurtech',
  'Roojai Insured by SOMPO',
  'Astra',
  'Mega Insurance',
  'MAG',
  'OONA',
];

export const VEHICLE_PRODUCTS: VehicleProduct[] = [
  {
    id: 'veh-001',
    name: 'Otomate Solitaire',
    provider: 'ACA',
    logo: '/images/aca.png',
    coverageBadge: 'TLO (Total Lost Only)',
    coverageCategory: 'Total Lost Only (TLO)',
    highlights: [
      '+350 Bengkel',
      'Garansi Perbaikan Bengkel',
      'Klaim lewat Aplikasi',
    ],
    originalPrice: 4200000,
    discountLabel: 'Disc 20%',
    price: 6175000,
    ownRisk: 'Rp 300.000 / kejadian',
    workshopsCount: '350+ Bengkel Rekanan',
    benefits: [
      { risk: 'Menanggung kerusakan', coverage: 'Sebagian & Total Saja' },
      { risk: 'Menanggung kehilangan kendaraan', coverage: 'Ya', isCheck: true },
      { risk: 'Menanggung pencurian kendaraan', coverage: 'Ya', isCheck: true },
    ],
  },
  {
    id: 'veh-002',
    name: 'Otomate Comprehensive',
    provider: 'ACA',
    logo: '/images/aca.png',
    coverageBadge: 'Comprehensive',
    coverageCategory: 'Comprehensive',
    highlights: [
      '+350 Bengkel',
      'Garansi Perbaikan Bengkel',
      'Klaim lewat Aplikasi',
    ],
    originalPrice: 4200000,
    discountLabel: 'Disc 20%',
    price: 6175000,
    ownRisk: 'Rp 300.000 / kejadian',
    workshopsCount: '350+ Bengkel Rekanan',
    benefits: [
      { risk: 'Menanggung kerusakan', coverage: 'Sebagian & Total (All Risk)' },
      { risk: 'Menanggung kehilangan kendaraan', coverage: 'Ya', isCheck: true },
      { risk: 'Menanggung pencurian kendaraan', coverage: 'Ya', isCheck: true },
    ],
  },
  {
    id: 'veh-003',
    name: 'Garda Oto Lite Package Comprehensive',
    provider: 'Astra',
    logo: '/images/astra.png',
    coverageBadge: 'Comprehensive',
    coverageCategory: 'Comprehensive',
    highlights: [
      '+350 Bengkel',
      'Garansi Perbaikan Bengkel',
      'Klaim lewat Aplikasi',
    ],
    originalPrice: 4200000,
    discountLabel: 'Disc 20%',
    price: 3621000,
    ownRisk: 'Rp 300.000 / kejadian',
    workshopsCount: '400+ Bengkel Astra',
    benefits: [
      { risk: 'Menanggung kerusakan', coverage: 'Sebagian & Total (All Risk)' },
      { risk: 'Menanggung kehilangan kendaraan', coverage: 'Ya', isCheck: true },
      { risk: 'Menanggung pencurian kendaraan', coverage: 'Ya', isCheck: true },
    ],
  },
  {
    id: 'veh-004',
    name: 'Basic Comprehensive',
    provider: 'Mega Insurance',
    logo: '/images/mega.png',
    coverageBadge: 'Comprehensive',
    coverageCategory: 'Comprehensive',
    highlights: [
      '+350 Bengkel',
      'Garansi Perbaikan Bengkel',
      'Klaim lewat Aplikasi',
    ],
    originalPrice: 4200000,
    discountLabel: 'Disc 20%',
    price: 3959000,
    ownRisk: 'Rp 300.000 / kejadian',
    workshopsCount: '350+ Bengkel Rekanan',
    benefits: [
      { risk: 'Menanggung kerusakan', coverage: 'Sebagian & Total (All Risk)' },
      { risk: 'Menanggung kehilangan kendaraan', coverage: 'Ya', isCheck: true },
      { risk: 'Menanggung pencurian kendaraan', coverage: 'Ya', isCheck: true },
    ],
  },
  {
    id: 'veh-005',
    name: 'Zurich Autocillin Comprehensive',
    provider: 'Zurich Syariah',
    logo: '/images/zurich.png',
    coverageBadge: 'Comprehensive',
    coverageCategory: 'Comprehensive',
    highlights: [
      '+350 Bengkel',
      'Garansi Perbaikan Bengkel',
      'Klaim lewat Aplikasi',
    ],
    originalPrice: 5100000,
    discountLabel: 'Disc 20%',
    price: 4080000,
    ownRisk: 'Rp 300.000 / kejadian',
    workshopsCount: '380+ Bengkel Rekanan',
    benefits: [
      { risk: 'Menanggung kerusakan', coverage: 'Sebagian & Total (All Risk)' },
      { risk: 'Menanggung kehilangan kendaraan', coverage: 'Ya', isCheck: true },
      { risk: 'Menanggung pencurian kendaraan', coverage: 'Ya', isCheck: true },
    ],
  },
  {
    id: 'veh-006',
    name: 'Simas Mobil TLO Protection',
    provider: 'Simas Insurtech',
    logo: '/images/sinarmas.png',
    coverageBadge: 'TLO (Total Lost Only)',
    coverageCategory: 'Total Lost Only (TLO)',
    highlights: [
      '+350 Bengkel',
      'Garansi Perbaikan Bengkel',
      'Klaim lewat Aplikasi',
    ],
    originalPrice: 2800000,
    discountLabel: 'Disc 20%',
    price: 2240000,
    ownRisk: 'Rp 300.000 / kejadian',
    workshopsCount: '350+ Bengkel Rekanan',
    benefits: [
      { risk: 'Menanggung kerusakan', coverage: 'Sebagian & Total Saja' },
      { risk: 'Menanggung kehilangan kendaraan', coverage: 'Ya', isCheck: true },
      { risk: 'Menanggung pencurian kendaraan', coverage: 'Ya', isCheck: true },
    ],
  },
];

export function formatRupiah(amount: number): string {
  return 'Rp ' + amount.toLocaleString('id-ID');
}
