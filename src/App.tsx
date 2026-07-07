import { useState } from 'react';
import { CalculationResult } from './types';
import { Calculator } from './components/Calculator';
import { InflationCharts } from './components/InflationCharts';
import { MilestonesTimeline } from './components/MilestonesTimeline';
import { AiExplainer } from './components/AiExplainer';
import { AdvancedAnalytics } from './components/AdvancedAnalytics';
import { calculateInflation } from './data';
import { Coins, HelpCircle, TrendingUp, BookOpen, Layers, Sun, Moon } from 'lucide-react';

export default function App() {
  const [startYear, setStartYear] = useState<number>(2000);
  const [targetYear, setTargetYear] = useState<number>(2026);
  const [amount, setAmount] = useState<number>(1000000);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch (e) {
      // Ignored
    }
    return 'dark'; // Default is Dark Mode
  });

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    try {
      localStorage.setItem('theme', newTheme);
    } catch (e) {
      // Ignored
    }
  };

  const handleMilestoneSelect = (year: number) => {
    // Interactive: set as target year if it's greater than current start, otherwise set as start year
    if (year > startYear) {
      setTargetYear(year);
    } else {
      setStartYear(year);
    }
  };

  const handleCalculate = (res: CalculationResult) => {
    setResult(res);
  };

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'light-theme bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'} flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden transition-colors duration-300`}>
      {/* Mesh Gradient Background Layers for Frosted Glass */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-5%] left-[-10%] w-[60%] h-[40%] rounded-full bg-indigo-600/25 blur-[130px]" id="mesh-glow-left"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-600/15 blur-[120px]" id="mesh-glow-right"></div>
        <div className="absolute top-[30%] right-[15%] w-[35%] h-[35%] rounded-full bg-purple-600/15 blur-[110px]" id="mesh-glow-center"></div>
      </div>

      {/* Header Container */}
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-xl sticky top-0 z-50 py-4 px-6 shadow-lg shadow-black/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-xl flex items-center justify-center shadow-lg">
              <Coins className="text-cyan-400 w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                Kalkulator Inflasi Indonesia
              </h1>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Histori Daya Beli & Indeks IHK (1970 - 2026)</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            {/* Theme Toggle Button */}
            <button
              onClick={() => handleThemeChange(theme === 'dark' ? 'light' : 'dark')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all duration-200 cursor-pointer ${
                theme === 'light'
                  ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
              }`}
              title={theme === 'light' ? 'Aktifkan Mode Gelap' : 'Aktifkan Mode Terang'}
              id="theme-toggle-btn"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="font-sans font-semibold">Mode Gelap</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
                  <span className="font-sans font-semibold">Mode Terang</span>
                </>
              )}
            </button>

            <div className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border ${
              theme === 'light'
                ? 'bg-slate-100 border-slate-200 text-slate-600'
                : 'bg-white/5 border-white/10 text-slate-300'
            }`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Data Resmi IHK / BPS</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6 relative z-10">
        
        {/* Intro Banner */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-1/2 -translate-y-1/2 right-10 opacity-[0.07] pointer-events-none">
            <TrendingUp className="w-48 h-48 text-cyan-400" />
          </div>
          <div className="max-w-3xl space-y-2 relative z-10">
            <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
              Analisis Keuangan Sejarah
            </span>
            <h2 className="text-2xl font-bold text-white tracking-tight sm:text-3xl mt-2.5">
              Seberapa Berharga Rupiah Anda dari Waktu ke Waktu?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed mt-1">
              Kalkulasikan nilai nominal uang Anda melintasi dekade ekonomi Indonesia. Aplikasi ini merekonstruksi Indeks Harga Konsumen (IHK) historis berdasarkan data resmi Badan Pusat Statistik (BPS) dan IMF untuk mengukur inflasi kumulatif secara presisi, dibantu penjelasan ekonomi berbasis AI.
            </p>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Column Left: Calculator Inputs & Summary (7 cols on large) */}
          <div className="lg:col-span-7 space-y-6">
            <Calculator
              startYear={startYear}
              targetYear={targetYear}
              amount={amount}
              onStartYearChange={setStartYear}
              onTargetYearChange={setTargetYear}
              onAmountChange={setAmount}
              onCalculate={handleCalculate}
            />

            {/* Interactive Charts Panel */}
            <InflationCharts
              startYear={startYear}
              targetYear={targetYear}
              onSelectStartYear={setStartYear}
              onSelectTargetYear={setTargetYear}
              theme={theme}
            />
          </div>

          {/* Column Right: AI Context & Historical Crisis Milestones (5 cols on large) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* AI Explainer Module */}
            {result && (
              <AiExplainer
                startYear={startYear}
                targetYear={targetYear}
                startAmount={amount}
                targetAmount={result.targetAmount}
                cumulativeInflation={result.cumulativeInflation}
                averageAnnualInflation={result.averageAnnualInflation}
              />
            )}

            {/* Historical Milestones List */}
            <MilestonesTimeline
              selectedStartYear={startYear}
              selectedTargetYear={targetYear}
              onSelectMilestoneYear={handleMilestoneSelect}
            />
          </div>
        </div>

        {/* Advanced Analytics & Projections */}
        <AdvancedAnalytics theme={theme} />

        {/* Educative Information Grid */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6" id="education-section">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
            <BookOpen className="text-cyan-400 w-5 h-5" />
            Metodologi & Cara Membaca Hasil
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-400">
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-cyan-400" />
                1. Indeks Harga Konsumen (IHK)
              </h4>
              <p className="leading-relaxed">
                Inflasi dihitung menggunakan laju perubahan Indeks Harga Konsumen (IHK). IHK mengukur rata-rata perubahan harga sekelompok komoditas barang dan jasa yang dikonsumsi rumah tangga dalam kurun waktu tertentu. Data dalam aplikasi ini merefleksikan indeks rata-rata tahunan berkelanjutan sejak tahun 1970.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                2. Rumus Nilai Setara Uang
              </h4>
              <p className="leading-relaxed">
                Untuk mencari nilai setara uang antar tahun, digunakan rumus dasar: <br />
                <code className="bg-slate-900/50 border border-white/5 px-1.5 py-0.5 rounded text-cyan-400 font-mono text-[10px]">Nilai Akhir = Nilai Awal × (IHK Tujuan / IHK Awal)</code>.<br />
                Metode ini memastikan bahwa daya beli (purchasing power) dari nominal uang di tahun awal sama persis nilainya dengan nominal uang di tahun tujuan.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-cyan-400" />
                3. Laju CAGR & Efek Compounding
              </h4>
              <p className="leading-relaxed">
                Laju rata-rata tahunan menggunakan konsep pertumbuhan majemuk (CAGR), bukan rata-rata aritmatika biasa. Hal ini karena inflasi bersifat akumulatif (compounding) tahun demi tahun. Laju inflasi yang tinggi (seperti 77.6% di tahun 1998) akan melipatgandakan indeks dasar secara permanen pada tahun-tahun berikutnya.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950/90 backdrop-blur-md py-6 text-center text-xs text-slate-500 space-y-2 px-4 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <p>© 2026 Kalkulator Inflasi Indonesia. Semua data historis dirangkum secara akurat dari BPS & Dana Moneter Internasional (IMF).</p>
          <p className="text-[10px] text-slate-600">Aplikasi dibangun dengan React, Tailwind CSS, Recharts, dan ditenagai oleh Google Gemini AI.</p>
        </div>
      </footer>
    </div>
  );
}
