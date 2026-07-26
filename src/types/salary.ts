export type ShiftType = 'M' | 'P' | 'N' | 'R';

export type ThemeMode = 'system' | 'dark' | 'light';

export interface ShiftData {
  type: ShiftType;
  hours: number;
}

export interface ShiftsMap {
  [dateStr: string]: ShiftData;
}

export interface RateSettings {
  base: number;
  nightSuppl: number;
  festivoRate: number;
  liquidazione: number;
  tfr: number;
  ferragostoBonus: number;
  inpsRate: number;
}

export interface MonthNetResult {
  nettoReale: number;
  nettoSpalmato: number;
}

export interface SalarySummary {
  totalHours: number;
  totalBase: number;
  totalNightSuppl: number;
  totalFestivoSuppl: number;
  totalLiquidazione: number;
  totalTfr: number;
  ferragostoBonus: number;
  totalGross: number;
  totaleNettoReale: number;
  totaleNettoSpalmato: number;
}

export interface NaspiResult {
  currentImp: number;
  currentWeeks: number;
  durataGiorni: number;
  assegnoMensile: number;
  totaleComplessivo: number;
}

export interface SeasonalStats {
  dailyAvg: number;
  nightsTotal: number;
  bestDay: string;
  projection: number;
  totalNet: number;
}
