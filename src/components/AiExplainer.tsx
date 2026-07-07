import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, AlertCircle, RefreshCw, MessageSquare } from 'lucide-react';

interface AiExplainerProps {
  startYear: number;
  targetYear: number;
  startAmount: number;
  targetAmount: number;
  cumulativeInflation: number;
  averageAnnualInflation: number;
}

export const AiExplainer: React.FC<AiExplainerProps> = ({
  startYear,
  targetYear,
  startAmount,
  targetAmount,
  cumulativeInflation,
  averageAnnualInflation
}) => {
  const [explanation, setExplanation] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [warning, setWarning] = useState<string>('');

  const fetchExplanation = async () => {
    if (startAmount <= 0) {
      setExplanation("Masukkan nilai nominal uang di kalkulator untuk mendapatkan penjelasan ekonomi makro.");
      return;
    }

    setLoading(true);
    setError('');
    setWarning('');
    
    try {
      const response = await fetch('/api/explain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          startYear,
          targetYear,
          startAmount,
          targetAmount,
          cumulativeInflation,
          averageAnnualInflation
        })
      });

      if (!response.ok) {
        throw new Error('Gagal menghubungi server untuk meminta penjelasan.');
      }

      const data = await response.json();
      setExplanation(data.explanation);
      if (data.warning) {
        setWarning(data.warning);
      }
    } catch (err: any) {
      console.log("Explanation fetch notice:", err?.message || err);
      setError(err.message || 'Terjadi kesalahan saat memuat penjelasan AI.');
    } finally {
      setLoading(false);
    }
  };

  // Trigger when parameters change with a debounce to prevent Gemini API quota limits (429)
  useEffect(() => {
    if (startAmount <= 0) {
      setExplanation("Masukkan nilai nominal uang di kalkulator untuk mendapatkan penjelasan ekonomi makro.");
      return;
    }

    const timer = setTimeout(() => {
      fetchExplanation();
    }, 1000); // 1-second debounce delay to prevent rapid consecutive calls

    return () => clearTimeout(timer);
  }, [startYear, targetYear, startAmount]);

  // Regex helper to format inline **bold** syntax safely into styled TSX elements
  const formatText = (text: string) => {
    return text.split('\n\n').map((paragraph, pIdx) => {
      // Split by bold markdown markers
      const parts = paragraph.split(/(\*\*.*?\*\*)/g);
      
      return (
        <p key={pIdx} className="mb-4 text-slate-300 leading-relaxed text-sm">
          {parts.map((part, partIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={partIdx} className="text-cyan-400 font-bold font-sans">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 md:p-8 shadow-2xl h-full flex flex-col justify-between" id="ai-explainer-card">
      <div>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Brain className="text-cyan-400 w-5 h-5" />
            Analisis Konteks Ekonomi AI
          </h2>
          <button
            onClick={fetchExplanation}
            disabled={loading || startAmount <= 0}
            title="Muat Ulang Analisis"
            className="p-2 text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 disabled:opacity-30 disabled:pointer-events-none transition-all active:scale-95 shadow-md"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
          </button>
        </div>

        {/* Warning Badge (e.g. Offline fallback notice) */}
        {warning && (
          <div className="mb-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl p-3.5 text-xs text-amber-400 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{warning}</span>
          </div>
        )}

        {/* Content Box */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 min-h-[300px] flex flex-col justify-center">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="relative">
                <div className="w-12 h-12 border-2 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin"></div>
                <Sparkles className="absolute -top-1 -right-1 text-cyan-400 w-4 h-4 animate-bounce" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-sm font-semibold text-white">Menganalisis Inflasi Historis...</p>
                <p className="text-xs text-slate-400 font-mono animate-pulse">Menghubungkan ke Gemini AI model...</p>
              </div>
            </div>
          ) : error ? (
            <div className="text-center py-8 space-y-4">
              <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-white">Gagal Memuat Analisis</p>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">{error}</p>
              </div>
              <button
                onClick={fetchExplanation}
                className="text-xs bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10 px-4 py-2 rounded-xl transition-all shadow-md"
              >
                Coba Lagi
              </button>
            </div>
          ) : explanation ? (
            <div className="prose prose-invert max-w-none prose-sm">
              {formatText(explanation)}
            </div>
          ) : (
            <div className="text-center py-12 space-y-3 text-slate-400">
              <MessageSquare className="w-10 h-10 mx-auto opacity-30 text-cyan-400" />
              <p className="text-sm leading-relaxed">Masukkan nilai nominal uang di atas untuk membaca analisis historis lengkap dari asisten AI ekonomi Indonesia.</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-white/5 flex items-center gap-2 text-[11px] text-slate-400">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        <span>Fitur ini didukung oleh model asisten pintar <strong className="text-slate-300">Gemini 3.5 Flash</strong>.</span>
      </div>
    </div>
  );
};
export default AiExplainer;
