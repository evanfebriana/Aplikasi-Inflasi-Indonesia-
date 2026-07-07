import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell
} from 'recharts';
import { inflationDataWithCPI } from '../data';
import { BarChart3, LineChart, HelpCircle } from 'lucide-react';

interface InflationChartsProps {
  startYear: number;
  targetYear: number;
  onSelectStartYear: (y: number) => void;
  onSelectTargetYear: (y: number) => void;
  theme?: 'light' | 'dark';
}

export const InflationCharts: React.FC<InflationChartsProps> = ({
  startYear,
  targetYear,
  onSelectStartYear,
  onSelectTargetYear,
  theme
}) => {
  const [activeTab, setActiveTab] = useState<'rate' | 'ihk'>('rate');
  const isLight = theme === 'light';

  const handleChartClick = (state: any) => {
    if (state && state.activePayload && state.activePayload.length > 0) {
      const year = state.activePayload[0].payload.year;
      // Interactive logic: click sets Target Year, if same or smaller, sets Start Year
      if (year === startYear) return;
      if (year < startYear) {
        onSelectStartYear(year);
      } else {
        onSelectTargetYear(year);
      }
    }
  };

  const getCustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className={`${isLight ? 'bg-white border-slate-200 text-slate-800' : 'bg-slate-950 border-slate-800 text-white'} border p-3 rounded-lg shadow-xl text-xs font-sans`}>
          <p className={`font-semibold ${isLight ? 'text-slate-900' : 'text-white'} mb-1`}>Tahun {data.year}</p>
          {activeTab === 'rate' ? (
            <p className="text-red-500 font-medium">
              Inflasi Tahunan: <span className="font-bold">{data.rate}%</span>
            </p>
          ) : (
            <p className="text-cyan-600 font-medium">
              Indeks Kumulatif (Base 1970): <span className="font-bold">{new Intl.NumberFormat('id-ID').format(Math.round(data.cpi))}</span>
            </p>
          )}
          <p className="text-slate-500 mt-1 text-[10px] italic">
            Klik untuk memilih tahun ini
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl" id="inflation-charts-container">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Visualisasi Historis</h2>
          <p className="text-xs text-slate-400 mt-0.5">Grafik laju inflasi dan pertumbuhan indeks harga konsumen Indonesia</p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('rate')}
            className={`flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg transition-all ${
              activeTab === 'rate'
                ? 'bg-white/10 text-white font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-cyan-400" />
            Laju Inflasi (%)
          </button>
          <button
            onClick={() => setActiveTab('ihk')}
            className={`flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg transition-all ${
              activeTab === 'ihk'
                ? 'bg-white/10 text-white font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <LineChart className="w-3.5 h-3.5 text-cyan-400" />
            Indeks IHK Kumulatif
          </button>
        </div>
      </div>

      {/* Quick interactive tip */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 mb-6 text-xs text-slate-300 flex items-center gap-2.5">
        <HelpCircle className="w-4 h-4 text-cyan-400 shrink-0" />
        <span>
          <strong className="text-white">Tips Interaktif: </strong> 
          Klik titik/batang tahun mana pun di grafik untuk mengaturnya sebagai tahun awal atau tujuan kalkulator secara cepat.
        </span>
      </div>

      {/* Chart Canvas Area */}
      <div className="h-72 w-full font-mono text-[10px]" id="recharts-stage-container">
        {activeTab === 'rate' ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={inflationDataWithCPI}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              onClick={handleChartClick}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={isLight ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.05)'} />
              <XAxis 
                dataKey="year" 
                stroke={isLight ? '#475569' : '#94a3b8'} 
                tickLine={false} 
              />
              <YAxis 
                stroke={isLight ? '#475569' : '#94a3b8'} 
                tickLine={false} 
                unit="%"
              />
              <Tooltip content={getCustomTooltip} cursor={{ fill: isLight ? 'rgba(15,23,42,0.03)' : 'rgba(255,255,255,0.04)', opacity: isLight ? 0.3 : 0.15 }} />
              
              {/* Highlight chosen start & target years */}
              <ReferenceLine x={startYear} stroke="#fb7185" strokeDasharray="5 5" label={{ value: 'Awal', position: 'insideTopLeft', fill: '#fb7185', fontSize: 10, fontWeight: 'bold' }} />
              <ReferenceLine x={targetYear} stroke="#22d3ee" strokeDasharray="5 5" label={{ value: 'Tujuan', position: 'insideTopRight', fill: '#22d3ee', fontSize: 10, fontWeight: 'bold' }} />
              
              <Bar dataKey="rate" fill="#06b6d4" radius={[4, 4, 0, 0]}>
                {inflationDataWithCPI.map((entry, index) => {
                  const isSelected = entry.year === startYear || entry.year === targetYear;
                  const isBetween = entry.year >= Math.min(startYear, targetYear) && entry.year <= Math.max(startYear, targetYear);
                  let color = '#22d3ee'; // default theme cyan
                  if (entry.rate > 15) {
                    color = '#f43f5e'; // Highlight extreme inflation years with rose
                  } else if (entry.rate > 8) {
                    color = '#fb923c'; // high inflation orange
                  }
                  if (entry.year === startYear) color = '#ec4899'; // Pink/Rose for start
                  if (entry.year === targetYear) color = '#22d3ee'; // Cyan for target
                  
                  return (
                    <Cell
                      key={`cell-${index}`}
                      fill={color}
                      fillOpacity={isSelected ? 1 : isBetween ? 0.7 : 0.3}
                      className="cursor-pointer transition-all duration-255 hover:fill-opacity-100"
                    />
                  );
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={inflationDataWithCPI}
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
              onClick={handleChartClick}
            >
              <defs>
                <linearGradient id="colorCpi" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={isLight ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.05)'} />
              <XAxis 
                dataKey="year" 
                stroke={isLight ? '#475569' : '#94a3b8'} 
                tickLine={false} 
              />
              <YAxis 
                stroke={isLight ? '#475569' : '#94a3b8'} 
                tickLine={false}
                tickFormatter={(value) => `${new Intl.NumberFormat('id-ID', { notation: 'compact' }).format(value)}`}
              />
              <Tooltip content={getCustomTooltip} />

              <ReferenceLine x={startYear} stroke="#fb7185" strokeDasharray="5 5" />
              <ReferenceLine x={targetYear} stroke="#22d3ee" strokeDasharray="5 5" />

              <Area
                type="monotone"
                dataKey="cpi"
                stroke="#06b6d4"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorCpi)"
                className="cursor-pointer"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4 pt-4 border-t border-white/5">
        <div className="flex items-center gap-4 text-[10px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-rose-500"></span> Tahun Awal ({startYear})
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400"></span> Tahun Tujuan ({targetYear})
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-slate-500/40"></span> Rentang Kalkulasi
          </span>
        </div>
        <span className="text-[10px] text-slate-500 font-sans italic">
          * Sumber data: Olahan IMF WEO & BPS
        </span>
      </div>
    </div>
  );
};
