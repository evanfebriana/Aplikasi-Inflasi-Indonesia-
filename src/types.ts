export interface InflationData {
  year: number;
  rate: number;
  cpi?: number; // Indeks Harga Konsumen (Compounded Index)
}

export interface HistoricalMilestone {
  year: number;
  title: string;
  tagline: string;
  description: string;
  details: string;
  rate: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface CalculationResult {
  startYear: number;
  targetYear: number;
  startAmount: number;
  targetAmount: number;
  cumulativeInflation: number; // Percentage, e.g. 150.5%
  averageAnnualInflation: number; // Percentage
  purchasingPowerRatio: number; // e.g. 0.4 meaning 40% of original value
  explanation?: string;
}
