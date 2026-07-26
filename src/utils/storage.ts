import { RateSettings, ShiftsMap, ThemeMode } from '../types/salary';
import { DEFAULT_RATES } from '../constants/defaults';

const STORAGE_KEYS = {
  SHIFTS: 'stagionale_shifts_v2',
  RATES: 'stagionale_rates',
  GOAL: 'stagionale_goal',
  THEME_MODE: 'stagionale_theme_mode',
  HIDE_IOS_WARNING: 'hideIosWarning'
};

export function loadShiftsFromStorage(): ShiftsMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SHIFTS);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error("Error loading shifts from storage", e);
    return {};
  }
}

export function saveShiftsToStorage(shifts: ShiftsMap): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SHIFTS, JSON.stringify(shifts));
  } catch (e) {
    console.error("Error saving shifts to storage", e);
  }
}

export function loadRatesFromStorage(): RateSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RATES);
    return raw ? JSON.parse(raw) : DEFAULT_RATES;
  } catch (e) {
    return DEFAULT_RATES;
  }
}

export function saveRatesToStorage(rates: RateSettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.RATES, JSON.stringify(rates));
  } catch (e) {
    console.error("Error saving rates to storage", e);
  }
}

export function loadGoalFromStorage(): number {
  const val = localStorage.getItem(STORAGE_KEYS.GOAL);
  return val ? parseFloat(val) || 0 : 0;
}

export function saveGoalToStorage(goal: number): void {
  localStorage.setItem(STORAGE_KEYS.GOAL, goal.toString());
}

export function loadThemeModeFromStorage(): ThemeMode {
  const raw = localStorage.getItem(STORAGE_KEYS.THEME_MODE);
  if (raw === 'dark' || raw === 'light' || raw === 'system') {
    return raw;
  }
  return 'system';
}

export function saveThemeModeToStorage(mode: ThemeMode): void {
  localStorage.setItem(STORAGE_KEYS.THEME_MODE, mode);
}

export function exportShiftsToCSV(shifts: ShiftsMap): void {
  let csvContent = "data:text/csv;charset=utf-8,Data,Turno,Ore\n";
  for (const [d, s] of Object.entries(shifts)) {
    if (s) {
      csvContent += `${d},${s.type},${s.hours}\n`;
    }
  }
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "turni_stagionale.csv");
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function encodeShiftsToBase64(shifts: ShiftsMap): string {
  return btoa(JSON.stringify(shifts));
}

export function decodeShiftsFromBase64(str: string): ShiftsMap | null {
  try {
    return JSON.parse(atob(str));
  } catch (e) {
    return null;
  }
}
