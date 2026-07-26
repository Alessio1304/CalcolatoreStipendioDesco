import { RateSettings, ShiftsMap, MonthNetResult, SalarySummary, NaspiResult, SeasonalStats } from '../types/salary';

export function isFestivo(year: number, month: number, day: number): boolean {
  const date = new Date(year, month, day);
  if (date.getDay() === 0) return true;
  if (month === 6 && day === 26) return true; // Sant'Anna (26 Luglio)
  if (month === 7 && day === 15) return true; // Ferragosto (15 Agosto)
  return false;
}

export function formatCurrency(num: number): string {
  return num.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' });
}

export function calculateMonthNet(
  year: number,
  month: number,
  shifts: ShiftsMap,
  rates: RateSettings
): MonthNetResult {
  let totalReale = 0;
  let totalLiq = 0;
  let totalTfr = 0;
  let hasAugust = false;

  for (const [dateStr, shiftData] of Object.entries(shifts)) {
    if (!shiftData) continue;
    const [y, m, d] = dateStr.split('-').map(Number);

    if (y === year && (m - 1) === month) {
      const hours = parseFloat(shiftData.hours.toString()) || 0;
      const isFest = isFestivo(y, m - 1, d);

      if (m === 8 && hours > 0) hasAugust = true;

      totalReale += hours * rates.base;
      if (isFest) totalReale += hours * (rates.festivoRate - rates.base);
      if (shiftData.type === 'N') totalReale += hours * rates.nightSuppl;

      totalLiq += hours * rates.liquidazione;
      totalTfr += hours * rates.tfr;
    }
  }

  if (month === 7 && hasAugust) {
    totalReale += rates.ferragostoBonus;
  }

  const nettoReale = totalReale * (1 - rates.inpsRate);
  const nettoSpalmato = nettoReale + (totalLiq * (1 - rates.inpsRate)) + totalTfr;
  return { nettoReale, nettoSpalmato };
}

export function calculateSummary(
  currentYear: number,
  shifts: ShiftsMap,
  rates: RateSettings
): SalarySummary {
  let totalHours = 0;
  let totalBase = 0;
  let totalNightSuppl = 0;
  let totalFestivoSuppl = 0;
  let totalLiquidazione = 0;
  let totalTfr = 0;
  let hasAugust = false;

  for (const [dateStr, shiftData] of Object.entries(shifts)) {
    if (!shiftData) continue;

    const [y, m, d] = dateStr.split('-').map(Number);
    if (y !== currentYear) continue;

    const hours = parseFloat(shiftData.hours.toString()) || 0;
    const isFest = isFestivo(y, m - 1, d);

    if (m === 8 && hours > 0) hasAugust = true;

    totalHours += hours;
    totalBase += hours * rates.base;
    totalLiquidazione += hours * rates.liquidazione;
    totalTfr += hours * rates.tfr;

    if (isFest) {
      totalFestivoSuppl += hours * (rates.festivoRate - rates.base);
    }

    if (shiftData.type === 'N') {
      totalNightSuppl += hours * rates.nightSuppl;
    }
  }

  const ferragostoBonus = hasAugust ? rates.ferragostoBonus : 0;
  const totalGross = totalBase + totalNightSuppl + totalFestivoSuppl + totalLiquidazione + ferragostoBonus;
  const totalRealeLordo = totalBase + totalNightSuppl + totalFestivoSuppl + ferragostoBonus;
  const totaleNettoReale = totalRealeLordo * (1 - rates.inpsRate);
  const totaleNettoSpalmato = totaleNettoReale + (totalLiquidazione * (1 - rates.inpsRate)) + totalTfr;

  return {
    totalHours,
    totalBase,
    totalNightSuppl,
    totalFestivoSuppl,
    totalLiquidazione,
    totalTfr,
    ferragostoBonus,
    totalGross,
    totaleNettoReale,
    totaleNettoSpalmato
  };
}

export function calculateNaspi(
  currentYear: number,
  shifts: ShiftsMap,
  rates: RateSettings
): NaspiResult {
  const dates = Object.keys(shifts).filter(d => d.startsWith(currentYear.toString())).sort();
  let currentWeeks = 0;

  if (dates.length > 0) {
    const first = new Date(dates[0]).getTime();
    const last = new Date(dates[dates.length - 1]).getTime();
    const spanDays = (last - first) / 86400000 + 1;
    currentWeeks = spanDays / 7;
  }

  let hasAugust = false;
  let totalImpRecalculated = 0;

  for (const [dateStr, shiftData] of Object.entries(shifts)) {
    if (!shiftData) continue;

    const [y, m, d] = dateStr.split('-').map(Number);
    if (y !== currentYear) continue;

    const hours = parseFloat(shiftData.hours.toString()) || 0;
    const isFest = isFestivo(y, m - 1, d);

    if (m === 8 && hours > 0) hasAugust = true;
    totalImpRecalculated += hours * rates.base;
    totalImpRecalculated += hours * rates.liquidazione;
    if (isFest) totalImpRecalculated += hours * (rates.festivoRate - rates.base);
    if (shiftData.type === 'N') totalImpRecalculated += hours * rates.nightSuppl;
  }

  if (hasAugust) totalImpRecalculated += rates.ferragostoBonus;

  const currentImp = totalImpRecalculated;
  const totalWeeks = currentWeeks;

  const durataSettimane = totalWeeks / 2;
  const durataGiorni = durataSettimane * 7;

  const retribMensile = totalWeeks > 0 ? (currentImp / totalWeeks) * 4.33 : 0;

  let assegnoMensile = 0;
  if (retribMensile <= 1425.21) {
    assegnoMensile = retribMensile * 0.75;
  } else {
    assegnoMensile = (1425.21 * 0.75) + ((retribMensile - 1425.21) * 0.25);
  }

  if (assegnoMensile > 1550.42) assegnoMensile = 1550.42;

  const totaleComplessivo = (assegnoMensile / 30) * durataGiorni;

  return {
    currentImp,
    currentWeeks,
    durataGiorni,
    assegnoMensile,
    totaleComplessivo
  };
}

export function calculateSeasonalStats(
  shifts: ShiftsMap,
  rates: RateSettings
): SeasonalStats {
  let totalDays = 0;
  let totalNet = 0;
  let totalNights = 0;
  const dayCounts: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

  for (const [dateStr, shift] of Object.entries(shifts)) {
    if (!shift) continue;
    totalDays++;
    if (shift.type === 'N') totalNights++;
    const d = new Date(dateStr);
    dayCounts[d.getDay()] = (dayCounts[d.getDay()] || 0) + 1;

    const y = d.getFullYear();
    const m = d.getMonth();
    const day = d.getDate();
    const isF = isFestivo(y, m, day);
    const h = parseFloat(shift.hours.toString()) || 0;

    const b = rates.base * h;
    const nS = shift.type === 'N' ? rates.nightSuppl * h : 0;
    const fS = isF ? (rates.festivoRate - rates.base) * h : 0;
    const liq = rates.liquidazione * h;
    const tfr = rates.tfr * h;

    let lordoReale = b + nS + fS;
    if (m === 7 && day === 15) lordoReale += rates.ferragostoBonus;

    const inps = lordoReale * rates.inpsRate;
    const nettoReale = lordoReale - inps;
    totalNet += (nettoReale + liq + tfr);
  }

  const dailyAvg = totalDays > 0 ? totalNet / totalDays : 0;
  const daysStr = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];
  let bestDayIdx = 0;
  let maxD = 0;
  for (let i = 0; i < 7; i++) {
    if ((dayCounts[i] || 0) > maxD) {
      maxD = dayCounts[i];
      bestDayIdx = i;
    }
  }

  const bestDay = maxD > 0 ? daysStr[bestDayIdx] : "N/A";
  const projection = dailyAvg * 90;

  return {
    dailyAvg,
    nightsTotal: totalNights,
    bestDay,
    projection,
    totalNet
  };
}

export function calculateIseeImpact(totalNet: number, familySize: string): number {
  let scale = 1.0;
  if (familySize === "2") scale = 1.57;
  else if (familySize === "3") scale = 2.04;
  else if (familySize === "4") scale = 2.46;
  else if (familySize === "5") scale = 2.85;

  return totalNet / scale;
}
