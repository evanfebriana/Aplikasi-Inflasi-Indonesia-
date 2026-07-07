import React, { useState, useEffect } from 'react';
import { CalculationResult } from '../types';
import { calculateInflation, inflationDataWithCPI, rupiahPresets } from '../data';
import { ArrowRight, HelpCircle, RefreshCw, Sparkles, TrendingUp } from 'lucide-react';

interface CalculatorProps {
  startYear: number;
  targetYear: number;
  amount: number;
  onStartYearChange: (y: number) => void;
  onTargetYearChange: (y: number) => void;
  onAmountChange: (a: number) => void;
  onCalculate: (result: CalculationResult) => void;
}

export const Calculator: React.FC<CalculatorProps> = ({
  startYear,
  targetYear,
  amount,
  onStartYearChange,
  onTargetYearChange,
  onAmountChange,
  onCalculate
}) => {
  const [inputValue, setInputValue] = useState<string>('1.000.000');
  const [presetLabel, setPresetLabel] = useState<string>('');

  // Sync state on mount or parameter changes
  useEffect(() => {
    const calculated = calculateInflation(startYear, targetYear, amount);
    onCalculate(calculated);
  }, [startYear, targetYear, amount]);

  const formatNumber = (num: number): string => {
    return new Intl.NumberFormat('id-ID').format(num);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Remove non-digits
    const cleanVal = e.target.value.replace(/\D/g, '');
    if (cleanVal === '') {
      setInputValue('');
      onAmountChange(0);
      return;
    }
    const numVal = parseInt(cleanVal, 10);
    setInputValue(formatNumber(numVal));
    onAmountChange(numVal);
    setPresetLabel(''); // Reset preset if user modifies manually
  };

  const applyPreset = (preset: typeof rupiahPresets[0]) => {
    onAmountChange(preset.value);
    setInputValue(formatNumber(preset.value));
    setPresetLabel(preset.desc);
  };

  const swapYears = () => {
    const temp = startYear;
    onStartYearChange(targetYear);
    onTargetYearChange(temp);
  };

  const result = calculateInflation(startYear, targetYear, amount);

  // Determine equivalent comparison texts
  const getFrictionalComparison = () => {
    if (amount <= 0) return null;
    
    const ratio = result.purchasingPowerRatio;
    
    if (startYear < targetYear) {
      // Inflation
      if (ratio < 0.05) {
        return "Daya beli uang Anda telah menyusut ekstrem (lebih dari 95%). Nilai nominal tersebut sekarang hampir kehilangan nilai riil aslinya jika dibelanjakan.";
      } else if (ratio < 0.2) {
        return "Daya beli menyusut sangat signifikan (80% - 95%). Barang berharga tinggi di masa lalu kini hanya berupa recehan jajan hari ini.";
      } else if (ratio < 0.5) {
        return "Daya beli uang berkurang lebih dari setengahnya. Anda memerlukan nominal lebih dari dua kali lipat untuk mempertahankan gaya hidup yang sama.";
      } else {
        return "Terjadi penurunan daya beli yang wajar seiring pertumbuhan ekonomi berkelanjutan.";
      }
    } else if (startYear > targetYear) {
      // Deflation comparison (looking back in history)
      return `Dengan standar harga tahun ${targetYear}, jumlah ini merupakan uang yang sangat besar di masa itu! Daya beli Anda meningkat sekitar ${formatNumber(Math.round(1 / ratio))} kali lipat jika dibawa ke masa lalu.`;
    }
    return "Tahun awal dan akhir sama, daya beli tetap 100%.";
  };

  return (
    <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 md:p-8 shadow-2xl" id="inflasi-calc-section">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
          <TrendingUp className="text-cyan-400 w-5 h-5" />
          Kalkulator Daya Beli Rupiah
        </h2>
        <span className="text-xs bg-white/10 text-cyan-400 border border-white/10 px-3 py-1 rounded-full font-mono font-semibold">
          Data BPS 1970 - 2026
        </span>
      </div>

      {/* Main Input Form */}
      <div className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-widest">
            Jumlah Uang (Rupiah)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold font-sans">
              Rp
            </span>
            <input
              type="text"
              id="amount-input"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="0"
              className="w-full bg-slate-900/50 border border-white/10 focus:border-cyan-500/50 rounded-2xl py-3.5 pl-11 pr-4 text-xl font-semibold text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all font-sans"
            />
          </div>
          {presetLabel && (
            <p className="mt-1.5 text-xs text-cyan-400 italic">
              * Setara: {presetLabel}
            </p>
          )}
        </div>

        {/* Quick Presets */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-widest">
            Gunakan Preset Historis
          </label>
          <div className="flex flex-wrap gap-2">
            {rupiahPresets.map((preset) => (
              <button
                key={preset.value}
                id={`preset-btn-${preset.value}`}
                onClick={() => applyPreset(preset)}
                className={`text-xs px-3 py-1.5 rounded-xl border transition-all text-left ${
                  amount === preset.value
                    ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300 font-bold shadow-sm'
                    : 'bg-white/5 border-white/10 hover:border-white/25 hover:bg-white/10 text-slate-300'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Year Selectors with Swap Button */}
        <div className="grid grid-cols-1 md:grid-cols-11 items-center gap-4 py-2">
          {/* Start Year */}
          <div className="md:col-span-5">
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-widest">
              Tahun Awal
            </label>
            <select
              id="start-year-select"
              value={startYear}
              onChange={(e) => onStartYearChange(parseInt(e.target.value, 10))}
              className="w-full bg-slate-900/50 border border-white/10 focus:border-cyan-500/50 rounded-2xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all font-sans font-medium"
            >
              {inflationDataWithCPI.map((d) => (
                <option key={d.year} value={d.year} className="bg-slate-950 text-white">
                  {d.year} {d.year === 2026 ? '(Estimasi)' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-1 flex justify-center pt-5 md:pt-4">
            <button
              onClick={swapYears}
              title="Tukar Tahun"
              id="swap-years-btn"
              className="p-3 bg-white/5 border border-white/10 rounded-full text-slate-300 hover:text-white hover:bg-white/10 hover:border-white/20 hover:scale-110 active:scale-95 transition-all shadow-md"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {/* Target Year */}
          <div className="md:col-span-5">
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-widest">
              Tahun Tujuan
            </label>
            <select
              id="target-year-select"
              value={targetYear}
              onChange={(e) => onTargetYearChange(parseInt(e.target.value, 10))}
              className="w-full bg-slate-900/50 border border-white/10 focus:border-cyan-500/50 rounded-2xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all font-sans font-medium"
            >
              {inflationDataWithCPI.map((d) => (
                <option key={d.year} value={d.year} className="bg-slate-950 text-white">
                  {d.year} {d.year === 2026 ? '(Estimasi)' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Box */}
      {amount > 0 && (
        <div className="mt-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden shadow-xl" id="calculation-results-box">
          <div className="absolute top-[-50%] right-[-30%] w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="text-slate-400 text-xs uppercase tracking-widest font-semibold mb-1">
            Nilai Setara di Tahun {targetYear}
          </div>
          <div className="text-3xl font-extrabold text-cyan-400 font-sans tracking-tight mb-4 flex items-baseline gap-2 flex-wrap">
            <span className="drop-shadow-[0_0_15px_rgba(34,211,238,0.2)]">Rp {formatNumber(Math.round(result.targetAmount))}</span>
            <span className="text-xs text-slate-400 font-normal">({startYear === targetYear ? 'Sama' : startYear < targetYear ? 'Kenaikan Harga' : 'Deflasi Historis'})</span>
          </div>

          <hr className="border-white/10 my-4" />

          {/* Stat Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                Kumulatif Inflasi
              </div>
              <div className={`text-lg font-bold font-sans ${result.cumulativeInflation >= 0 ? 'text-rose-400' : 'text-cyan-400'}`}>
                {result.cumulativeInflation >= 0 ? '+' : ''}
                {formatNumber(result.cumulativeInflation)}%
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                Laju Rata-Rata / Tahun
              </div>
              <div className="text-lg font-bold font-sans text-slate-100">
                {formatNumber(result.averageAnnualInflation)}%
              </div>
            </div>
          </div>

          {/* Purchasing Power Description */}
          {getFrictionalComparison() && (
            <div className="mt-4 bg-white/5 border border-white/10 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed flex gap-2.5 items-start">
              <HelpCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-200">Dampak Daya Beli: </span>
                {getFrictionalComparison()}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
