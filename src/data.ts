import { InflationData, HistoricalMilestone, CalculationResult } from './types';

export const rawInflationData: InflationData[] = [
  { year: 1970, rate: 8.88 },
  { year: 1971, rate: 4.41 },
  { year: 1972, rate: 6.42 },
  { year: 1973, rate: 31.01 },
  { year: 1974, rate: 40.62 },
  { year: 1975, rate: 19.10 },
  { year: 1976, rate: 19.78 },
  { year: 1977, rate: 11.00 },
  { year: 1978, rate: 8.11 },
  { year: 1979, rate: 18.53 },
  { year: 1980, rate: 18.00 },
  { year: 1981, rate: 12.21 },
  { year: 1982, rate: 9.52 },
  { year: 1983, rate: 11.80 },
  { year: 1984, rate: 10.47 },
  { year: 1985, rate: 4.73 },
  { year: 1986, rate: 5.83 },
  { year: 1987, rate: 9.28 },
  { year: 1988, rate: 8.04 },
  { year: 1989, rate: 6.42 },
  { year: 1990, rate: 7.81 },
  { year: 1991, rate: 9.41 },
  { year: 1992, rate: 7.53 },
  { year: 1993, rate: 9.68 },
  { year: 1994, rate: 8.53 },
  { year: 1995, rate: 9.43 },
  { year: 1996, rate: 7.94 },
  { year: 1997, rate: 11.10 },
  { year: 1998, rate: 77.63 },
  { year: 1999, rate: 20.49 },
  { year: 2000, rate: 9.38 },
  { year: 2001, rate: 11.50 },
  { year: 2002, rate: 11.85 },
  { year: 2003, rate: 6.76 },
  { year: 2004, rate: 6.06 },
  { year: 2005, rate: 10.45 },
  { year: 2006, rate: 13.11 },
  { year: 2007, rate: 6.41 },
  { year: 2008, rate: 11.06 },
  { year: 2009, rate: 4.39 },
  { year: 2010, rate: 5.13 },
  { year: 2011, rate: 5.36 },
  { year: 2012, rate: 4.28 },
  { year: 2013, rate: 6.41 },
  { year: 2014, rate: 6.40 },
  { year: 2015, rate: 6.36 },
  { year: 2016, rate: 3.53 },
  { year: 2017, rate: 3.81 },
  { year: 2018, rate: 3.20 },
  { year: 2019, rate: 2.82 },
  { year: 2020, rate: 2.03 },
  { year: 2021, rate: 1.56 },
  { year: 2022, rate: 4.21 },
  { year: 2023, rate: 3.67 },
  { year: 2024, rate: 2.51 },
  { year: 2025, rate: 2.30 },
  { year: 2026, rate: 2.50 }
];

// Calculate programmatically cumulative index (IHK) starting at 100 for 1970
export const getInflationDataWithCPI = (): InflationData[] => {
  let currentCPI = 100;
  return rawInflationData.map((d, index) => {
    if (index > 0) {
      currentCPI = currentCPI * (1 + d.rate / 100);
    }
    return {
      ...d,
      cpi: parseFloat(currentCPI.toFixed(4))
    };
  });
};

export const inflationDataWithCPI = getInflationDataWithCPI();

export const historicalMilestones: HistoricalMilestone[] = [
  {
    year: 1974,
    title: "Oil Boom (Minyak Melimpah)",
    tagline: "Ledakan Ekspor Minyak Bumi",
    description: "Pertumbuhan ekonomi sangat pesat dipicu ekspor minyak mentah, namun diikuti inflasi tinggi sebesar 40.62% akibat 'Dutch Disease' dan meningkatnya jumlah uang beredar.",
    details: "Perang Yom Kippur 1973 memicu boikot minyak Arab, menyebabkan harga minyak dunia melonjak 400%. Sebagai eksportir minyak anggota OPEC, Indonesia kebanjiran devisa yang memicu peningkatan belanja negara secara masif. Akibatnya, harga-arga domestik meroket dan inflasi mencapai salah satu titik tertinggi di era Orde Baru.",
    rate: 40.62,
    severity: "high"
  },
  {
    year: 1998,
    title: "Krisis Moneter Asia (Krismon)",
    tagline: "Puncak Keruntuhan Finansial Indonesia",
    description: "Kehancuran nilai tukar Rupiah menyebabkan harga barang impor meroket, melumpuhkan sektor perbankan dan industri, memicu inflasi terdahsyat sejarah modern sebesar 77.63%.",
    details: "Krisis berawal dari jatuhnya Baht Thailand pada tahun 1997 yang dengan cepat menular ke Indonesia. Rupiah terdepresiasi dari Rp 2.500/USD menjadi Rp 16.000/USD. Krisis ekonomi ini berujung pada krisis sosial-politik hebat yang mengakhiri 32 tahun kekuasaan Presiden Soeharto. Barang kebutuhan pokok langka dan harga makanan naik berlipat ganda dalam hitungan bulan.",
    rate: 77.63,
    severity: "critical"
  },
  {
    year: 2005,
    title: "Pengurangan Subsidi BBM SBY",
    tagline: "Kenaikan Harga Minyak Dunia",
    description: "Presiden Susilo Bambang Yudhoyono memotong subsidi bahan bakar minyak (BBM) hingga harga premium naik lebih dari 100%, mendorong inflasi rata-rata tahunan naik ke 10.45%.",
    details: "Lonjakan harga minyak mentah dunia hingga mendekati USD 70 per barel membebani APBN secara ekstrim. Pemerintah mengambil keputusan tidak populer untuk menaikkan harga solar, bensin premium, dan minyak tanah. Langkah ini menyulut demonstrasi besar dan lonjakan biaya transportasi serta barang konsumsi dasar di akhir tahun 2005.",
    rate: 10.45,
    severity: "medium"
  },
  {
    year: 2008,
    title: "Krisis Keuangan Global",
    tagline: "Dampak Krisis Subprime Mortgage",
    description: "Pecahnya gelembung finansial di Amerika Serikat menyebar ke seluruh dunia. Inflasi Indonesia terkatrol naik ke 11.06% akibat harga komoditas global yang liar.",
    details: "Pemerintah kembali terpaksa menaikkan harga BBM bersubsidi sebesar rata-rata 28.7% di pertengahan tahun untuk menyelamatkan APBN dari lonjakan harga minyak global yang sempat menembus USD 140 per barel. Inflasi melonjak hingga dua digit sebelum akhirnya diredam lewat kebijakan suku bunga ketat Bank Indonesia.",
    rate: 11.06,
    severity: "high"
  },
  {
    year: 2013,
    title: "Penyesuaian Subsidi Era SBY Akhir",
    tagline: "Upaya Penyelamatan Defisit Fiskal",
    description: "Kenaikan harga bensin Premium (44%) dan Solar (22%) memicu kenaikan inflasi tahunan ke level 6.41% untuk meredam defisit neraca transaksi berjalan.",
    details: "Meningkatnya impor minyak bumi membuat Indonesia mengalami defisit transaksi berjalan yang menekan nilai tukar Rupiah. Untuk menjaga kesehatan fiskal, pemerintah menyesuaikan harga bensin Premium dari Rp 4.500 menjadi Rp 6.500 per liter, yang langsung berdampak pada harga bahan pangan.",
    rate: 6.41,
    severity: "low"
  },
  {
    year: 2020,
    title: "Pandemi COVID-19",
    tagline: "Deflasi Tekanan Daya Beli & Lockdown",
    description: "Inflasi anjlok ke titik terendah dalam sejarah Indonesia (2.03% pada 2020 dan 1.56% pada 2021) karena pembatasan mobilitas sosial ekstrem dan pelemahan daya beli.",
    details: "Kebijakan PSBB (Pembatasan Sosial Berskala Besar) menutup pusat perbelanjaan, menghentikan transportasi, dan memicu gelombang PHK massal. Meskipun rantai pasok terganggu, lesunya konsumsi rumah tangga dan jatuhnya harga minyak mentah dunia membuat tingkat inflasi domestik merosot sangat rendah, mencerminkan kelesuan ekonomi.",
    rate: 2.03,
    severity: "low"
  },
  {
    year: 2022,
    title: "Kenaikan BBM Pasca-Pandemi",
    tagline: "Ketegangan Geopolitik & Pemulihan Global",
    description: "Inflasi naik ke 4.21% dipicu oleh penyesuaian harga Pertalite dan Solar subsidi di tengah kenaikan harga energi akibat konflik Rusia-Ukraina.",
    details: "Pemulihan ekonomi pasca-pandemi yang dibarengi pecahnya perang di Ukraina mendongkrak harga minyak dunia (ICP) jauh melampaui asumsi APBN. Pemerintah menaikkan harga Pertalite sebesar 30.7% (dari Rp 7.650 menjadi Rp 10.000 per liter). Keputusan ini menaikkan tarif logistik dan menyumbang inflasi yang cukup tinggi di akhir tahun.",
    rate: 4.21,
    severity: "low"
  }
];

// Helper functions for calculation
export const calculateInflation = (
  startYear: number,
  targetYear: number,
  startAmount: number
): CalculationResult => {
  const startData = inflationDataWithCPI.find((d) => d.year === startYear);
  const targetData = inflationDataWithCPI.find((d) => d.year === targetYear);

  if (!startData || !targetData) {
    throw new Error("Tahun yang dipilih di luar rentang data historis.");
  }

  const startCPI = startData.cpi || 100;
  const targetCPI = targetData.cpi || 100;

  // Formula: TargetAmount = StartAmount * (TargetCPI / StartCPI)
  const ratio = targetCPI / startCPI;
  const targetAmount = startAmount * ratio;
  
  // Cumulative Inflation = ((TargetCPI - StartCPI) / StartCPI) * 100
  const cumulativeInflation = (ratio - 1) * 100;

  // Average annual compound inflation
  const yearsDiff = Math.abs(targetYear - startYear);
  let averageAnnualInflation = 0;
  if (yearsDiff > 0) {
    if (targetYear >= startYear) {
      averageAnnualInflation = (Math.pow(ratio, 1 / yearsDiff) - 1) * 100;
    } else {
      averageAnnualInflation = (Math.pow(1 / ratio, 1 / yearsDiff) - 1) * 100;
    }
  }

  // Purchasing power ratio
  // E.g. Rp 1 in target year has the purchasing power of Rp X in start year
  const purchasingPowerRatio = startYear <= targetYear ? 1 / ratio : ratio;

  return {
    startYear,
    targetYear,
    startAmount,
    targetAmount: parseFloat(targetAmount.toFixed(2)),
    cumulativeInflation: parseFloat(cumulativeInflation.toFixed(2)),
    averageAnnualInflation: parseFloat(averageAnnualInflation.toFixed(2)),
    purchasingPowerRatio: parseFloat(purchasingPowerRatio.toFixed(4))
  };
};

export const rupiahPresets = [
  { value: 1000, label: "Rp 1.000", desc: "Uang jajan anak SD tahun 90-an" },
  { value: 10000, label: "Rp 10.000", desc: "Harga semangkok bakso tahun 2000" },
  { value: 100000, label: "Rp 100.000", desc: "Uang saku mingguan mahasiswa tahun 2002" },
  { value: 1000000, label: "Rp 1.000.000", desc: "Gaji UMR bulanan kota besar tahun 2000-an" },
  { value: 10000000, label: "Rp 10.000.000", desc: "Harga motor bebek baru tahun 1997-1998" },
  { value: 100000000, label: "Rp 100.000.000", desc: "Harga rumah sederhana tahun 90-an akhir" }
];
