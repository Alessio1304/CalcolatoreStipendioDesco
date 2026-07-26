import React, { createContext, useContext, useState, useEffect } from 'react';
import { ShiftType, ShiftsMap, RateSettings, SalarySummary, MonthNetResult, ThemeMode } from '../types/salary';
import {
  loadShiftsFromStorage,
  saveShiftsToStorage,
  loadRatesFromStorage,
  saveRatesToStorage,
  loadGoalFromStorage,
  saveGoalToStorage,
  decodeShiftsFromBase64
} from '../utils/storage';
import { calculateSummary, calculateMonthNet, isFestivo } from '../utils/calculator';

interface SalaryContextType {
  shifts: ShiftsMap;
  rates: RateSettings;
  currentDate: Date;
  goal: number;
  activeTool: ShiftType | 'EDIT';
  quickHours: number;
  themeMode: ThemeMode;
  isDarkEffective: boolean;
  canUndo: boolean;
  canRedo: boolean;

  // Actions
  setShift: (dateStr: string, type: ShiftType, hours: number) => void;
  removeShift: (dateStr: string) => void;
  applyFastFill: (type: ShiftType, hours: number) => void;
  resetAllShifts: () => void;
  undo: () => void;
  redo: () => void;
  updateRates: (newRates: RateSettings) => void;
  updateGoal: (newGoal: number) => void;
  cycleThemeMode: () => void;
  setThemeMode: (mode: ThemeMode) => void;
  setCurrentDate: React.Dispatch<React.SetStateAction<Date>>;
  setActiveTool: (tool: ShiftType | 'EDIT') => void;
  setQuickHours: (hours: number) => void;
  importShifts: (newShifts: ShiftsMap) => void;

  // Derived data
  summary: SalarySummary;
  currentMonthNet: MonthNetResult;
}

const SalaryContext = createContext<SalaryContextType | undefined>(undefined);

export const SalaryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [shifts, setShifts] = useState<ShiftsMap>(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const importData = urlParams.get('import');
    if (importData) {
      const decoded = decodeShiftsFromBase64(importData);
      if (decoded) {
        saveShiftsToStorage(decoded);
        window.history.replaceState({}, document.title, window.location.pathname);
        return decoded;
      }
    }
    return loadShiftsFromStorage();
  });

  const [rates, setRatesState] = useState<RateSettings>(loadRatesFromStorage);
  const [goal, setGoalState] = useState<number>(loadGoalFromStorage);
  
  // System Dark Mode Detection
  const [systemIsDark, setSystemIsDark] = useState<boolean>(() => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [currentDate, setCurrentDate] = useState<Date>(() => {
    const d = new Date();
    if (d.getMonth() < 6) {
      d.setMonth(6);
    } else if (d.getMonth() > 8) {
      d.setMonth(8);
    }
    d.setDate(1);
    return d;
  });

  const [activeTool, setActiveTool] = useState<ShiftType | 'EDIT'>('EDIT');
  const [quickHours, setQuickHours] = useState<number>(8);

  // Undo / Redo history
  const [historyStack, setHistoryStack] = useState<string[]>([JSON.stringify(shifts)]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);

  // Listen to system dark mode preference changes automatically
  useEffect(() => {
    if (!window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setSystemIsDark(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, []);

  const isDarkEffective = systemIsDark;

  useEffect(() => {
    if (isDarkEffective) {
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
    }
  }, [isDarkEffective]);

  const pushHistory = (newShifts: ShiftsMap) => {
    const jsonStr = JSON.stringify(newShifts);
    setHistoryStack(prev => {
      const sliced = prev.slice(0, historyIndex + 1);
      return [...sliced, jsonStr];
    });
    setHistoryIndex(prev => prev + 1);
  };

  const setShift = (dateStr: string, type: ShiftType, hours: number) => {
    const updated = { ...shifts, [dateStr]: { type, hours } };
    setShifts(updated);
    saveShiftsToStorage(updated);
    pushHistory(updated);
  };

  const removeShift = (dateStr: string) => {
    const updated = { ...shifts };
    delete updated[dateStr];
    setShifts(updated);
    saveShiftsToStorage(updated);
    pushHistory(updated);
  };

  const applyFastFill = (type: ShiftType, hours: number) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const lastDay = new Date(year, month + 1, 0).getDate();
    const updated = { ...shifts };

    for (let day = 1; day <= lastDay; day++) {
      if (!isFestivo(year, month, day)) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        if (type === 'R') {
          delete updated[dateStr];
        } else {
          updated[dateStr] = { type, hours };
        }
      }
    }

    setShifts(updated);
    saveShiftsToStorage(updated);
    pushHistory(updated);
  };

  const resetAllShifts = () => {
    const updated = {};
    setShifts(updated);
    saveShiftsToStorage(updated);
    pushHistory(updated);
  };

  const undo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      const prevShifts = JSON.parse(historyStack[newIndex]);
      setHistoryIndex(newIndex);
      setShifts(prevShifts);
      saveShiftsToStorage(prevShifts);
    }
  };

  const redo = () => {
    if (historyIndex < historyStack.length - 1) {
      const newIndex = historyIndex + 1;
      const nextShifts = JSON.parse(historyStack[newIndex]);
      setHistoryIndex(newIndex);
      setShifts(nextShifts);
      saveShiftsToStorage(nextShifts);
    }
  };

  const updateRates = (newRates: RateSettings) => {
    setRatesState(newRates);
    saveRatesToStorage(newRates);
  };

  const updateGoal = (newGoal: number) => {
    setGoalState(newGoal);
    saveGoalToStorage(newGoal);
  };

  const cycleThemeMode = () => {};
  const setThemeMode = (_mode: ThemeMode) => {};

  const importShifts = (newShifts: ShiftsMap) => {
    setShifts(newShifts);
    saveShiftsToStorage(newShifts);
    pushHistory(newShifts);
  };

  const summary = calculateSummary(currentDate.getFullYear(), shifts, rates);
  const currentMonthNet = calculateMonthNet(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    shifts,
    rates
  );

  return (
    <SalaryContext.Provider
      value={{
        shifts,
        rates,
        currentDate,
        goal,
        activeTool,
        quickHours,
        themeMode: 'system',
        isDarkEffective,
        canUndo: historyIndex > 0,
        canRedo: historyIndex < historyStack.length - 1,

        setShift,
        removeShift,
        applyFastFill,
        resetAllShifts,
        undo,
        redo,
        updateRates,
        updateGoal,
        cycleThemeMode,
        setThemeMode,
        setCurrentDate,
        setActiveTool,
        setQuickHours,
        importShifts,

        summary,
        currentMonthNet
      }}
    >
      {children}
    </SalaryContext.Provider>
  );
};

export const useSalary = () => {
  const context = useContext(SalaryContext);
  if (!context) {
    throw new Error('useSalary must be used within a SalaryProvider');
  }
  return context;
};
