import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Brush,
  ReferenceDot
} from 'recharts';
import { inflationDataWithCPI } from '../data';
import {
  LineChart as ChartIcon,
  Columns,
  Sparkles,
  ChevronRight,
  TrendingUp,
  AlertCircle,
  HelpCircle,
  Clock,
  ArrowRight,
  Gauge,
  CheckCircle2,
  CalendarDays
} from 'lucide-react';

export interface AdvancedAnalyticsProps {
  theme?: 'light' | 'dark';
}

export const AdvancedAnalytics: React.FC<AdvancedAnalyticsProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const [activeSubTab, setActiveSubTab] = useState<'interactive' | 'comparison' | 'prediction'>('interactive');

  // Interactive Chart Zoom & Filter Presets
  const [zoomRange, setZoomRange] = useState<{ start: number; end: number }>({
    start: 1970,
    end: 2026
  });

  const chartData = useMemo(() => {
    return inflationDataWithCPI.filter(
      (d) => d.year >= zoomRange.start && d.year <= zoomRange.end
    );
  }, [zoomRange]);

  const setPresetRange = (start: number, end: number) => {
    setZoomRange({ start, end });
  };

  // Prediction State
  const [forecastModel, setForecastModel] = useState<'recent' | 'reform' | 'bi_target'>('recent');

  // Calculates prediction for 2027 based on selected model
  const predictionResult = useMemo(() => {
    const lastYearData = inflationDataWithCPI[inflationDataWithCPI.length - 1]; // 2026
    const lastCPI = lastYearData.cpi || 100;

    let predictedRate = 2.50; // default Target BI
    let description = '';
    let formula = '';
    const assumptions: string[] = [];

    switch (forecastModel) {
      case 'recent':
        // Mean of last 5 years (2022-2026)
        const recentData = inflationDataWithCPI.slice(-5);
        const sumRates = recentData.reduce((sum, d) => sum + d.rate, 0);
        predictedRate = parseFloat((sumRates / 5).toFixed(2));
        description = 'Menggunakan rata-rata bergerak (moving average) 5 tahun terakhir pasca-pandemi. Mengasumsikan pemulihan ekonomi terus berlanjut dengan tantangan geopolitik regional yang moderat.';
        formula = 'Predicted Rate = Σ(Rate 2022..2026) / 5';
        assumptions.push(
          'Daya beli domestik stabil tanpa guncangan energi makro mendadak.',
          'Kebijakan penyesuaian administered prices (seperti tarif listrik) tetap terukur.',
          'Nilai tukar Rupiah berfluktuasi wajar di kisaran Rp15.500 - Rp16.500 per USD.'
        );
        break;
      case 'reform':
        // Mean of Era Reformasi (2000-2026)
        const reformData = inflationDataWithCPI.filter((d) => d.year >= 2000);
        const sumReform = reformData.reduce((sum, d) => sum + d.rate, 0);
        predictedRate = parseFloat((sumReform / reformData.length).toFixed(2));
        description = 'Menggunakan basis rata-rata historis jangka panjang sejak Era Reformasi (2000-2026). Mewakili siklus bisnis penuh Indonesia dengan memperhitungkan siklus komoditas berkala.';
        formula = 'Predicted Rate = Σ(Rate 2000..2026) / 27';
        assumptions.push(
          'Mencakup potensi siklus inflasi tinggi akibat ketidakpastian iklim ekstrem (El Niño) terhadap komoditas pangan.',
          'Memperhitungkan inflasi musiman tahunan saat momentum Lebaran & tahun baru secara penuh.',
          'Risiko volatilitas harga barang impor (imported inflation) tercermin secara historis.'
        );
        break;
      case 'bi_target':
      default:
        predictedRate = 2.50;
        description = 'Mengacu pada titik tengah jangkar sasaran inflasi resmi Bank Indonesia untuk mendukung pertumbuhan ekonomi berkelanjutan.';
        formula = 'Target BI = 2.5% ± 1%';
        assumptions.push(
          'Koordinasi sinergis yang sangat kuat antara TPIP (Pusat) dan TPID (Daerah) dalam menjaga pasokan pangan.',
          'Kebijakan moneter Bank Indonesia (BI-Rate) yang responsif dan pro-stabilitas.',
          'Stabilitas harga energi global sehingga tidak memicu kenaikan subsidi BBM domestik.'
        );
        break;
    }

    const predictedCPI = lastCPI * (1 + predictedRate / 100);

    return {
      rate: predictedRate,
      cpi: parseFloat(predictedCPI.toFixed(4)),
      description,
      formula,
      assumptions
    };
  }, [forecastModel]);


  // Period Comparison State
  const [periodA, setPeriodA] = useState<{ start: number; end: number }>({ start: 1990, end: 2000 });
  const [periodB, setPeriodB] = useState<{ start: number; end: number }>({ start: 2010, end: 2020 });

  // Calculate comparative metrics
  const comparisonResults = useMemo(() => {
    const calculateMetrics = (start: number, end: number) => {
      const dataRange = inflationDataWithCPI.filter((d) => d.year >= start && d.year <= end);
      if (dataRange.length === 0) return null;

      const startCPI = dataRange[0].cpi || 100;
      const endCPI = dataRange[dataRange.length - 1].cpi || 100;
      const yearsDiff = end - start;
      
      const cumulative = ((endCPI / startCPI) - 1) * 100;
      let average = 0;
      if (yearsDiff > 0) {
        average = (Math.pow(endCPI / startCPI, 1 / yearsDiff) - 1) * 100;
      }

      // Find peak
      let peakYear = start;
      let peakRate = -999;
      dataRange.forEach((d) => {
        if (d.rate > peakRate) {
          peakRate = d.rate;
          peakYear = d.year;
        }
      });

      return {
        cumulative: parseFloat(cumulative.toFixed(2)),
        average: parseFloat(average.toFixed(2)),
        peakYear,
        peakRate,
        yearsCount: dataRange.length
      };
    };

    const metricsA = calculateMetrics(periodA.start, periodA.end);
    const metricsB = calculateMetrics(periodB.start, periodB.end);

    // Dynamic economic summary generation
    let summaryText = '';
    if (metricsA && metricsB) {
      const isAHigher = metricsA.average > metricsB.average;
      const ratio = isAHigher 
        ? (metricsA.average / (metricsB.average || 1)).toFixed(1)
        : (metricsB.average / (metricsA.average || 1)).toFixed(1);

      const periodStrA = `${periodA.start}-${periodA.end}`;
      const periodStrB = `${periodB.start}-${periodB.end}`;

      summaryText = `Periode **${isAHigher ? periodStrA : periodStrB}** mencatat laju inflasi rata-rata tahunan sebesar **${isAHigher ? metricsA.average : metricsB.average}%**, sekitar **${ratio}x lebih tinggi** dibandingkan periode **${isAHigher ? periodStrB : periodStrA}** (${isAHigher ? metricsB.average : metricsA.average}%). `;

      if (metricsA.peakRate > 15 || metricsB.peakRate > 15) {
        const peakPeriod = metricsA.peakRate > metricsB.peakRate ? periodStrA : periodStrB;
        const peakYr = metricsA.peakRate > metricsB.peakRate ? metricsA.peakYear : metricsB.peakYear;
        const peakRt = metricsA.peakRate > metricsB.peakRate ? metricsA.peakRate : metricsB.peakRate;
        summaryText += `Perbedaan ekstrem ini dipengaruhi oleh krisis ekonomi makro, di mana puncak inflasi tertinggi terjadi pada tahun **${peakYr}** (${peakRt}%) di dalam periode **${peakPeriod}**. `;
      } else {
        summaryText += `Kedua era ini mencerminkan stabilitas ekonomi yang relatif terkendali di bawah jangkar moneter modern pasca-tahun 2000-an. `;
      }

      if (Math.abs(metricsA.average - metricsB.average) < 1) {
        summaryText += `Secara keseluruhan, kedua periode ini menunjukkan karakteristik inflasi yang sangat mirip, menandakan tingkat pertumbuhan dan stabilitas harga yang konsisten di Indonesia pada tahun-tahun tersebut.`;
      } else if (isAHigher && periodA.end <= 2000) {
        summaryText += `Hal ini menegaskan bahwa dekade 1970-an hingga 1990-an di Indonesia memiliki intensitas fluktuasi inflasi yang jauh lebih dinamis seiring transisi struktural industri, dibandingkan era modern pasca-2010 yang jauh lebih stabil dan matang.`;
      } else if (!isAHigher && periodB.end <= 2000) {
        summaryText += `Hal ini menegaskan pentingnya transisi moneter modern, di mana era terdahulu memikul inflasi struktural yang lebih berat sementara era yang lebih baru menikmati manajemen harga konsumen yang lebih efektif.`;
      } else {
        summaryText += `Kestabilan pada periode yang lebih rendah mencerminkan keberhasilan koordinasi kebijakan fiskal pemerintah dan manajemen moneter Bank Indonesia dalam menjinakkan inflasi barang kebutuhan pokok.`;
      }
    }

    return {
      metricsA,
      metricsB,
      summaryText
    };
  }, [periodA, periodB]);

  // Year choices lists
  const yearOptions = useMemo(() => {
    return inflationDataWithCPI.map((d) => d.year);
  }, []);

  return (
    <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6" id="advanced-analytics-container">
      {/* Tab Selectors */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="text-cyan-400 w-5 h-5 animate-pulse" />
            Analisis & Prediksi Makro Lanjutan
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Fitur interaktif untuk menganalisis, membandingkan tren, dan memproyeksikan inflasi masa depan
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start sm:self-auto shrink-0">
          <button
            onClick={() => setActiveSubTab('interactive')}
            className={`flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg transition-all ${
              activeSubTab === 'interactive'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold shadow-md border border-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ChartIcon className="w-3.5 h-3.5" />
            Zoom & Detail IHK
          </button>
          <button
            onClick={() => setActiveSubTab('comparison')}
            className={`flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg transition-all ${
              activeSubTab === 'comparison'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold shadow-md border border-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            Bandingkan 2 Era
          </button>
          <button
            onClick={() => setActiveSubTab('prediction')}
            className={`flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg transition-all ${
              activeSubTab === 'prediction'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold shadow-md border border-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            Model Prediksi 2027
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: Zoomable and Interactive Line Chart */}
      {activeSubTab === 'interactive' && (
        <div className="space-y-6" id="subtab-zoomable-chart">
          {/* Preset Buttons for Quick Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 mr-2 uppercase tracking-wider">
              Rentang Cepat:
            </span>
            <button
              onClick={() => setPresetRange(1970, 2026)}
              className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 px-3 py-1.5 rounded-xl text-slate-200 transition-all active:scale-95"
            >
              Semua (1970-2026)
            </button>
            <button
              onClick={() => setPresetRange(1995, 2005)}
              className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 px-3 py-1.5 rounded-xl text-slate-200 transition-all active:scale-95"
            >
              Era Krismon & Transisi (1995-2005)
            </button>
            <button
              onClick={() => setPresetRange(2010, 2020)}
              className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 px-3 py-1.5 rounded-xl text-slate-200 transition-all active:scale-95"
            >
              Era Pembangunan Dekade Ini (2010-2020)
            </button>
            <button
              onClick={() => setPresetRange(2020, 2026)}
              className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 px-3 py-1.5 rounded-xl text-slate-200 transition-all active:scale-95"
            >
              Pandemi & Pasca-Pandemi (2020-2026)
            </button>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Kurva Multi-Faktor Indeks IHK vs Laju Inflasi
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Menampilkan relasi nilai IHK riil dan volatilitas persentase tahunan. Gunakan slider Brush di bawah untuk zoom/pan.
                </p>
              </div>
              <div className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                Rentang Aktif: {zoomRange.start} - {zoomRange.end}
              </div>
            </div>

            {/* Recharts Area for zoom/pan */}
            <div className="h-80 w-full font-mono text-[10px]" id="zoom-line-chart-stage">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={isLight ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.05)'} />
                  <XAxis 
                    dataKey="year" 
                    stroke={isLight ? '#475569' : '#94a3b8'} 
                    tickLine={false} 
                  />
                  <YAxis 
                    yAxisId="left"
                    stroke="#06b6d4" 
                    tickLine={false}
                    name="IHK"
                    tickFormatter={(value) => `${new Intl.NumberFormat('id-ID', { notation: 'compact' }).format(value)}`}
                  />
                  <YAxis 
                    yAxisId="right"
                    orientation="right"
                    stroke="#f43f5e" 
                    tickLine={false} 
                    unit="%"
                    name="Inflasi"
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: isLight ? '#ffffff' : '#020617', 
                      borderColor: isLight ? 'rgba(15,23,42,0.15)' : 'rgba(255,255,255,0.1)', 
                      borderRadius: '12px', 
                      fontFamily: 'Inter, sans-serif',
                      color: isLight ? '#0f172a' : '#fff'
                    }}
                    labelStyle={{ color: isLight ? '#0f172a' : '#fff', fontWeight: 'bold', fontSize: '12px' }}
                    itemStyle={{ color: isLight ? '#334155' : '#cbd5e1' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px', color: isLight ? '#334155' : '#cbd5e1' }} />

                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="cpi"
                    name="Indeks IHK (Skala Kiri)"
                    stroke="#22d3ee"
                    strokeWidth={3}
                    dot={{ r: 3, stroke: '#22d3ee', strokeWidth: 1, fill: isLight ? '#ffffff' : '#020617' }}
                    activeDot={{ r: 6 }}
                  />

                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="rate"
                    name="Inflasi Tahunan % (Skala Kanan)"
                    stroke="#f43f5e"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    dot={{ r: 2, stroke: '#f43f5e', strokeWidth: 1, fill: isLight ? '#ffffff' : '#020617' }}
                    activeDot={{ r: 4 }}
                  />

                  <Brush
                    dataKey="year"
                    height={30}
                    stroke={isLight ? 'rgba(15,23,42,0.15)' : 'rgba(255,255,255,0.15)'}
                    fill={isLight ? '#f1f5f9' : '#0f172a'}
                    tickFormatter={(tick) => `${tick}`}
                    startIndex={0}
                    endIndex={chartData.length - 1}
                    onChange={(range) => {
                      if (range && typeof range.startIndex === 'number' && typeof range.endIndex === 'number') {
                        const startYr = chartData[range.startIndex]?.year;
                        const endYr = chartData[range.endIndex]?.year;
                        if (startYr && endYr) {
                          setZoomRange({ start: startYr, end: endYr });
                        }
                      }
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: Era Comparison Period Selectors & Dashboard */}
      {activeSubTab === 'comparison' && (
        <div className="space-y-6" id="subtab-era-comparison">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Period A Selectors */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                <span className="w-6 h-6 rounded-lg bg-pink-500/20 text-pink-400 flex items-center justify-center font-bold text-xs">
                  A
                </span>
                <h3 className="text-sm font-bold text-white">Rentang Periode Pertama (A)</h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
                    Tahun Mulai
                  </label>
                  <select
                    value={periodA.start}
                    onChange={(e) => {
                      const start = parseInt(e.target.value, 10);
                      setPeriodA((prev) => ({ ...prev, start, end: Math.max(start, prev.end) }));
                    }}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                  >
                    {yearOptions.map((y) => (
                      <option key={y} value={y} className="bg-slate-950 text-white">
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
                    Tahun Selesai
                  </label>
                  <select
                    value={periodA.end}
                    onChange={(e) => {
                      const end = parseInt(e.target.value, 10);
                      setPeriodA((prev) => ({ ...prev, end, start: Math.min(end, prev.start) }));
                    }}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                  >
                    {yearOptions.filter(y => y >= periodA.start).map((y) => (
                      <option key={y} value={y} className="bg-slate-950 text-white">
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {comparisonResults.metricsA && (
                <div className="grid grid-cols-2 gap-3 pt-3">
                  <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5">Rata-rata/Tahun</p>
                    <p className="text-lg font-bold text-white">{comparisonResults.metricsA.average}%</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5">Kumulatif Era A</p>
                    <p className="text-lg font-bold text-slate-100">+{comparisonResults.metricsA.cumulative}%</p>
                  </div>
                  <div className="col-span-2 bg-rose-500/5 border border-rose-500/10 rounded-xl p-3 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] text-rose-300 uppercase tracking-wider">Inflasi Puncak Era A</p>
                      <p className="text-xs font-semibold text-white">Tahun {comparisonResults.metricsA.peakYear}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-bold text-rose-400">{comparisonResults.metricsA.peakRate}%</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Period B Selectors */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                <span className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-xs">
                  B
                </span>
                <h3 className="text-sm font-bold text-white">Rentang Periode Kedua (B)</h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
                    Tahun Mulai
                  </label>
                  <select
                    value={periodB.start}
                    onChange={(e) => {
                      const start = parseInt(e.target.value, 10);
                      setPeriodB((prev) => ({ ...prev, start, end: Math.max(start, prev.end) }));
                    }}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                  >
                    {yearOptions.map((y) => (
                      <option key={y} value={y} className="bg-slate-950 text-white">
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
                    Tahun Selesai
                  </label>
                  <select
                    value={periodB.end}
                    onChange={(e) => {
                      const end = parseInt(e.target.value, 10);
                      setPeriodB((prev) => ({ ...prev, end, start: Math.min(end, prev.start) }));
                    }}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2 px-3 text-white text-xs focus:outline-none"
                  >
                    {yearOptions.filter(y => y >= periodB.start).map((y) => (
                      <option key={y} value={y} className="bg-slate-950 text-white">
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {comparisonResults.metricsB && (
                <div className="grid grid-cols-2 gap-3 pt-3">
                  <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5">Rata-rata/Tahun</p>
                    <p className="text-lg font-bold text-white">{comparisonResults.metricsB.average}%</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5">Kumulatif Era B</p>
                    <p className="text-lg font-bold text-slate-100">+{comparisonResults.metricsB.cumulative}%</p>
                  </div>
                  <div className="col-span-2 bg-rose-500/5 border border-rose-500/10 rounded-xl p-3 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] text-rose-300 uppercase tracking-wider">Inflasi Puncak Era B</p>
                      <p className="text-xs font-semibold text-white">Tahun {comparisonResults.metricsB.peakYear}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-bold text-rose-400">{comparisonResults.metricsB.peakRate}%</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Dynamic Insight Narrative Container */}
          <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-5 space-y-2.5">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              Insight Perbandingan Periode Ekonomi
            </h4>
            <div className="text-xs text-slate-200 leading-relaxed font-sans">
              {comparisonResults.summaryText.split('**').map((part, index) => {
                if (index % 2 === 1) {
                  return <strong key={index} className="text-cyan-300 font-bold">{part}</strong>;
                }
                return part;
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: Simplified Forecasting Model */}
      {activeSubTab === 'prediction' && (
        <div className="space-y-6" id="subtab-prediction-model">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Model selector input & Results */}
            <div className="md:col-span-5 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">
                  Model Asumsi Prediksi (Tahun 2027)
                </label>
                <div className="space-y-2.5">
                  <button
                    onClick={() => setForecastModel('recent')}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex flex-col gap-1 ${
                      forecastModel === 'recent'
                        ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-200'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Rata-rata Bergerak 5 Tahun</span>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300">
                        Jangka Pendek
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">Sensitif terhadap realisasi stabilitas terdekat (2022-2026).</p>
                  </button>

                  <button
                    onClick={() => setForecastModel('reform')}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex flex-col gap-1 ${
                      forecastModel === 'reform'
                        ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-200'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Rata-rata Era Reformasi</span>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300">
                        Siklus Penuh
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">Mewakili laju rata-rata riil pasca pergantian rezim moneter.</p>
                  </button>

                  <button
                    onClick={() => setForecastModel('bi_target')}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex flex-col gap-1 ${
                      forecastModel === 'bi_target'
                        ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-200'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Sasaran Jangkar BI</span>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300">
                        Konservatif
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">Target ketat kestabilan harga jangka menengah panjang.</p>
                  </button>
                </div>
              </div>

              {/* Formula reference */}
              <div className="bg-white/5 border border-white/5 rounded-2xl p-4 text-[11px] text-slate-400 space-y-1">
                <span className="font-semibold text-slate-300">Formula Kalkulasi Prediksi:</span>
                <p className="font-mono text-cyan-400">{predictionResult.formula}</p>
                <p className="font-mono text-cyan-400">Estimated CPI 2027 = CPI 2026 × (1 + Pred_Rate)</p>
              </div>
            </div>

            {/* Projected Output Metrics & Macro Assumptions */}
            <div className="md:col-span-7 space-y-5">
              <div className="bg-gradient-to-r from-cyan-950/20 to-blue-950/10 border border-cyan-500/15 rounded-3xl p-5 md:p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none"></div>

                <div className="flex justify-between items-start gap-4 mb-3">
                  <div>
                    <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">
                      Prediksi Tingkat Inflasi (2027)
                    </span>
                    <h4 className="text-4xl font-extrabold text-white mt-1">
                      {predictionResult.rate}%
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest block">
                      Target Indeks IHK (Est.)
                    </span>
                    <p className="text-base font-bold text-cyan-300 font-mono mt-1">
                      {new Intl.NumberFormat('id-ID').format(Math.round(predictionResult.cpi))}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-sans border-t border-white/5 pt-3">
                  {predictionResult.description}
                </p>
              </div>

              {/* Assumptions checklist */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-5 md:p-6 space-y-3.5">
                <h4 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-cyan-400 shrink-0" />
                  Asumsi & Indikator Ekonomi Utama (2027)
                </h4>

                <div className="space-y-3">
                  {predictionResult.assumptions.map((asm, i) => (
                    <div key={i} className="flex gap-2.5 items-start">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-slate-300 leading-relaxed font-sans">
                        {asm}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdvancedAnalytics;
