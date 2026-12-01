export interface BenefitItem {
  risk: string;
  compensation: string;
}

export interface ExclusionGroup {
  title: string;
  items: string[];
}

export interface AccidentProduct {
  id: string;
  name: string;
  provider: string;
  logo: string;
  period: string;
  maxPurchase: string;
  price: number;
  benefits: BenefitItem[];
  terms: string[];
  exclusions: ExclusionGroup[];
  claimSteps: string[];
  claimRules: string[];
}

export const ACCIDENT_PRODUCTS: AccidentProduct[] = [
  {
    id: 'aca-smartcare',
    name: 'SmartCare',
    provider: 'ACA Asuransi',
    logo: '/images/aca.png',
    period: '1 bulan',
    maxPurchase: '1 Polis / akun',
    price: 2000,
    benefits: [
      { risk: 'Meninggal dunia karena kecelakaan lalu lintas', compensation: 'Rp 5.000.000' },
      { risk: 'Meninggal dunia bukan karena kecelakaan lalu lintas dan non lalu lintas', compensation: 'Rp 500.000' },
      { risk: 'Cacat permanen', compensation: 'Rp 5.000.000' },
      { risk: 'Kehilangan penglihatan kedua belah mata', compensation: 'Rp 5.000.000' },
      { risk: 'Hilang atau tidak berfungsinya kedua lengan', compensation: 'Rp 5.000.000' },
      { risk: 'Hilang atau tidak berfungsinya kedua tungkai kaki', compensation: 'Rp 5.000.000' },
      {
        risk: 'Hilang atau tidak berfungsinya:\n• Penglihatan satu mata dan satu lengan, atau\n• Penglihatan satu mata dan satu tungkai kaki, atau\n• Satu tungkai kaki dan satu lengan',
        compensation: 'Rp 5.000.000',
      },
      {
        risk: 'Cacat total, dalam hal kegilaan atau kelumpuhan total yang diderita Peserta sebagai akibat langsung dari suatu kecelakaan',
        compensation: 'Rp 5.000.000',
      },
      {
        risk: 'Biaya perawatan atau pengobatan akibat lalu lintas berdasarkan kuitansi (Wajib rawat inap 1×24 jam)',
        compensation: 'Rp 500.000',
      },
    ],
    terms: [
      'Usia peserta 17 – 65 tahun.',
      'Satu akun dapat membeli maksimal satu polis.',
      'Asuransi mulai berlaku setelah tanggal daftar peserta asuransi diterima sistem dan akan berakhir pada tanggal yang tercetak disertifikat asuransi.',
    ],
    exclusions: [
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
    ],
    claimSteps: [
      'Siapkan dokumen – dokumen yang dibutuhkan.',
      'Pilih polis yang akan diklaim, kemudian klik “Ajukan Klaim”.',
      'Pilih salah satu manfaat yang ingin diklaim.',
      'Isi dan lengkapi formulir klaim yang disediakan.',
      'Selanjutnya, klik “Kirim Pengajuan Klaim”',
    ],
    claimRules: [
      'Klaim diajukan maksimal dalam waktu 30 (tiga puluh) hari kalender setelah tanggal terjadinya musibah',
      'Pembayaran santuanan dilakukan dalam waktu 10 (sepuluh) hari kerja setelah pengajuan dan semua dokumen klaim dilengkapi dan santunan klaim dinyatakan dapat dibayarkan.',
      'Asuransi ini hanya bisa dilakukan satu kali klaim.',
      'Periode asuransi akan otomatis berakhir jika salah satu benefit atau santunan dibayar ke peserta asuransi.',
    ],
  },
  {
    id: 'astra-self-protect',
    name: 'Self Protect',
    provider: 'Asuransi Astra',
    logo: '/images/astra.png',
    period: '1 bulan',
    maxPurchase: '1 Polis / akun',
    price: 5000,
    benefits: [
      { risk: 'Meninggal dunia karena kecelakaan lalu lintas', compensation: 'Rp 15.000.000' },
      { risk: 'Meninggal dunia bukan karena kecelakaan lalu lintas dan non lalu lintas', compensation: 'Rp 1.500.000' },
      { risk: 'Cacat permanen', compensation: 'Rp 15.000.000' },
      { risk: 'Kehilangan penglihatan kedua belah mata', compensation: 'Rp 15.000.000' },
      { risk: 'Hilang atau tidak berfungsinya kedua lengan', compensation: 'Rp 15.000.000' },
      { risk: 'Hilang atau tidak berfungsinya kedua tungkai kaki', compensation: 'Rp 15.000.000' },
      {
        risk: 'Biaya perawatan atau pengobatan akibat lalu lintas berdasarkan kuitansi (Wajib rawat inap 1×24 jam)',
        compensation: 'Rp 1.500.000',
      },
    ],
    terms: [
      'Usia peserta 17 – 65 tahun.',
      'Satu akun dapat membeli maksimal satu polis.',
      'Asuransi mulai berlaku setelah tanggal daftar peserta asuransi diterima sistem dan akan berakhir pada tanggal yang tercetak disertifikat asuransi.',
    ],
    exclusions: [
      {
        title: 'Penyakit atau kondisi medis tertentu',
        items: [
          'Cedera atau kematian akibat penyakit bawaan, bukan kecelakaan.',
          'Serangan jantung, stroke, epilepsi, atau gangguan mental.',
        ],
      },
      {
        title: 'Tindakan yang Melanggar Hukum',
        items: [
          'Olahraga ekstrem dan balap kendaraan bermotor.',
          'Operasi perang, pemberontakan, atau kerusuhan bersenjata.',
        ],
      },
    ],
    claimSteps: [
      'Siapkan dokumen – dokumen yang dibutuhkan.',
      'Pilih polis yang akan diklaim, kemudian klik “Ajukan Klaim”.',
      'Pilih salah satu manfaat yang ingin diklaim.',
      'Isi dan lengkapi formulir klaim yang disediakan.',
      'Selanjutnya, klik “Kirim Pengajuan Klaim”',
    ],
    claimRules: [
      'Klaim diajukan maksimal dalam waktu 30 (tiga puluh) hari kalender setelah tanggal terjadinya musibah.',
      'Asuransi ini hanya bisa dilakukan satu kali klaim.',
    ],
  },
  {
    id: 'mega-self-protect',
    name: 'Self Protect',
    provider: 'Mega Insurance',
    logo: '/images/mega.png',
    period: '1 bulan',
    maxPurchase: '1 Polis / akun',
    price: 6000,
    benefits: [
      { risk: 'Meninggal dunia karena kecelakaan lalu lintas', compensation: 'Rp 20.000.000' },
      { risk: 'Meninggal dunia bukan karena kecelakaan lalu lintas dan non lalu lintas', compensation: 'Rp 2.000.000' },
      { risk: 'Cacat permanen', compensation: 'Rp 20.000.000' },
      { risk: 'Kehilangan penglihatan kedua belah mata', compensation: 'Rp 20.000.000' },
      { risk: 'Hilang atau tidak berfungsinya kedua lengan', compensation: 'Rp 20.000.000' },
      { risk: 'Hilang atau tidak berfungsinya kedua tungkai kaki', compensation: 'Rp 20.000.000' },
      {
        risk: 'Biaya perawatan atau pengobatan akibat lalu lintas berdasarkan kuitansi (Wajib rawat inap 1×24 jam)',
        compensation: 'Rp 2.000.000',
      },
    ],
    terms: [
      'Usia peserta 18 – 60 tahun.',
      'Satu akun dapat membeli maksimal satu polis.',
      'Asuransi mulai berlaku setelah tanggal daftar peserta asuransi diterima sistem.',
    ],
    exclusions: [
      {
        title: 'Penyakit atau kondisi medis tertentu',
        items: [
          'Cedera atau kematian akibat penyakit, bukan kecelakaan.',
        ],
      },
      {
        title: 'Kondisi lainnya',
        items: [
          'Tindakan kriminal, bunuh diri, atau pemalsuan dokumen klaim.',
        ],
      },
    ],
    claimSteps: [
      'Siapkan dokumen – dokumen yang dibutuhkan.',
      'Pilih polis yang akan diklaim, kemudian klik “Ajukan Klaim”.',
      'Pilih salah satu manfaat yang ingin diklaim.',
      'Isi dan lengkapi formulir klaim yang disediakan.',
      'Selanjutnya, klik “Kirim Pengajuan Klaim”',
    ],
    claimRules: [
      'Klaim diajukan maksimal dalam waktu 30 (tiga puluh) hari kalender setelah tanggal terjadinya musibah.',
      'Asuransi ini hanya bisa dilakukan satu kali klaim.',
    ],
  },
];

export function formatRupiah(amount: number): string {
  return 'Rp ' + amount.toLocaleString('id-ID');
}