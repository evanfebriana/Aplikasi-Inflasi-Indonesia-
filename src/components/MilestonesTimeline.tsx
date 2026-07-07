import React from 'react';
import { HistoricalMilestone } from '../types';
import { historicalMilestones } from '../data';
import { AlertCircle, Calendar, Zap, Sparkles } from 'lucide-react';

interface MilestonesTimelineProps {
  onSelectMilestoneYear: (year: number) => void;
  selectedStartYear: number;
  selectedTargetYear: number;
}

export const MilestonesTimeline: React.FC<MilestonesTimelineProps> = ({
  onSelectMilestoneYear,
  selectedStartYear,
  selectedTargetYear
}) => {
  
  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'high':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      default:
        return 'bg-white/5 text-slate-300 border-white/10';
    }
  };

  const getSeverityBorder = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'border-l-4 border-l-rose-500';
      case 'high':
        return 'border-l-4 border-l-orange-500';
      case 'medium':
        return 'border-l-4 border-l-amber-500';
      default:
        return 'border-l-4 border-l-slate-400';
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl" id="milestones-timeline-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Zap className="text-cyan-400 w-5 h-5" />
            Milestones Sejarah Ekonomi Indonesia
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Momen-momen krusial yang membentuk laju inflasi Indonesia</p>
        </div>
      </div>

      {/* Timeline items stack */}
      <div className="space-y-4 max-h-[520px] overflow-y-auto pr-2 custom-scrollbar">
        {historicalMilestones.map((m) => {
          const isStart = selectedStartYear === m.year;
          const isTarget = selectedTargetYear === m.year;
          
          return (
            <div
              key={m.year}
              id={`milestone-card-${m.year}`}
              className={`bg-white/5 rounded-2xl p-4 border border-white/10 hover:border-white/20 transition-all ${getSeverityBorder(m.severity)} ${
                isStart || isTarget ? 'ring-2 ring-cyan-500/30 border-cyan-500/50 bg-cyan-950/10' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-bold bg-white/5 border border-white/10 text-white font-mono px-2.5 py-0.5 rounded-xl flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {m.year}
                  </span>
                  <h3 className="text-sm font-bold text-slate-100">{m.title}</h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-[10px] uppercase font-semibold font-mono px-2 py-0.5 rounded-full border ${getSeverityBadge(m.severity)}`}>
                    Inflasi: {m.rate}%
                  </span>
                </div>
              </div>

              <p className="text-xs font-semibold text-cyan-400 mb-1.5">{m.tagline}</p>
              <p className="text-xs text-slate-400 mb-3.5 leading-relaxed">{m.description}</p>

              {/* Extended Details foldout / info */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-2.5 mb-3 text-[11px] text-slate-300 leading-relaxed font-sans">
                <span className="font-semibold text-cyan-400">Penyebab utama: </span>
                {m.details}
              </div>

              {/* Quick actions to inject this year to inputs */}
              <div className="flex items-center justify-between pt-1.5 border-t border-white/5">
                <span className="text-[10px] text-slate-400 font-mono">
                  {isStart ? '👉 Dipilih sebagai Tahun Awal' : isTarget ? '👉 Dipilih sebagai Tahun Tujuan' : 'Tidak terpilih'}
                </span>
                <button
                  id={`select-milestone-btn-${m.year}`}
                  onClick={() => onSelectMilestoneYear(m.year)}
                  className={`text-[11px] font-medium px-3 py-1 rounded-lg border flex items-center gap-1.5 transition-all ${
                    isStart || isTarget
                      ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400 font-semibold cursor-default'
                      : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20 text-slate-200 active:scale-95'
                  }`}
                  disabled={isStart || isTarget}
                >
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  Gunakan Tahun Ini
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default MilestonesTimeline;
