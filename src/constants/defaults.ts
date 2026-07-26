import { RateSettings } from '../types/salary';

export const DEFAULT_RATES: RateSettings = {
  base: 10.25538,
  nightSuppl: 2.18009,
  festivoRate: 14.72027,
  liquidazione: 4.0256,
  tfr: 0.64576,
  ferragostoBonus: 65.71,
  inpsRate: 0.0919
};

export const MONTH_NAMES = [
  "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
  "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"
];

export const MONTH_NAMES_UPPER = MONTH_NAMES.map(m => m.toUpperCase());

export const WEEKDAYS = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];
