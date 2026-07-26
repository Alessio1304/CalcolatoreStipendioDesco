import React from 'react';
import { useSalary } from '../../context/SalaryContext';
import { WEEKDAYS, MONTH_NAMES } from '../../constants/defaults';
import { isFestivo, formatCurrency } from '../../utils/calculator';
import { CalendarDay } from './CalendarDay';
import { ChevronLeft, ChevronRight, Printer, ChevronDown, Undo, Redo } from 'lucide-react';

interface CalendarGridProps {
  onOpenDayModal: (dateStr: string, day: number) => void;
  onOpenMonthYearModal: () => void;
  onGeneratePDF: () => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  onOpenDayModal,
  onOpenMonthYearModal,
  onGeneratePDF
}) => {
  const {
    shifts,
    currentDate,
    setCurrentDate,
    currentMonthNet,
    undo,
    redo,
    canUndo,
    canRedo
  } = useSalary();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(prev => {
      const next = new Date(prev);
      if (next.getMonth() === 6) {
        next.setFullYear(next.getFullYear() - 1);
        next.setMonth(8);
      } else {
        next.setMonth(next.getMonth() - 1);
      }
      return next;
    });
  };

  const handleNextMonth = () => {
    setCurrentDate(prev => {
      const next = new Date(prev);
      if (next.getMonth() === 8) {
        next.setFullYear(next.getFullYear() + 1);
        next.setMonth(6);
      } else {
        next.setMonth(next.getMonth() + 1);
      }
      return next;
    });
  };

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startingDay = firstDay.getDay() || 7; // Convert Sunday 0 to 7

  const emptyCells = Array.from({ length: startingDay - 1 });
  const dayCells = Array.from({ length: lastDay.getDate() }, (_, i) => i + 1);

  return (
    <div className="calendar-main">
      <div className="calendar-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button id="prev-month" onClick={handlePrevMonth} title="Mese precedente">
            <ChevronLeft size={20} />
          </button>
          
          <button
            onClick={undo}
            disabled={!canUndo}
            style={{ opacity: canUndo ? 1 : 0.3, pointerEvents: canUndo ? 'auto' : 'none' }}
            title="Annulla ultima modifica"
          >
            <Undo size={16} />
          </button>
          <button
            onClick={redo}
            disabled={!canRedo}
            style={{ opacity: canRedo ? 1 : 0.3, pointerEvents: canRedo ? 'auto' : 'none' }}
            title="Ripristina modifica"
          >
            <Redo size={16} />
          </button>
        </div>

        <div className="month-info" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h2
              id="current-month-display"
              onClick={onOpenMonthYearModal}
              title="Cambia Mese/Anno"
            >
              {MONTH_NAMES[month]} {year}
              <ChevronDown size={20} style={{ marginLeft: '4px', opacity: 0.6 }} />
            </h2>
            <button
              id="btn-print-pdf"
              onClick={onGeneratePDF}
              title="Scarica Busta Paga PDF"
              style={{
                width: '32px',
                height: '32px',
                background: 'var(--color-blue)',
                color: 'white',
                border: 'none',
                padding: '4px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Printer size={16} />
            </button>
          </div>
          <div id="current-month-total" className="month-total">
            Busta: {formatCurrency(currentMonthNet.nettoReale)} | Spalmato: {formatCurrency(currentMonthNet.nettoSpalmato)}
          </div>
        </div>

        <button id="next-month" onClick={handleNextMonth} title="Mese successivo">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="calendar-grid-header">
        {WEEKDAYS.map((dayName, idx) => (
          <div key={dayName} className={idx === 6 ? 'festivo-text' : ''}>
            {dayName}
          </div>
        ))}
      </div>

      <div className="calendar-grid" id="calendar-days">
        {emptyCells.map((_, idx) => (
          <CalendarDay key={`empty-${idx}`} day={null} />
        ))}
        {dayCells.map(day => {
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const isFest = isFestivo(year, month, day);
          const shiftData = shifts[dateStr];

          return (
            <CalendarDay
              key={dateStr}
              day={day}
              dateStr={dateStr}
              isFest={isFest}
              shiftData={shiftData}
              onClick={() => onOpenDayModal(dateStr, day)}
            />
          );
        })}
      </div>
    </div>
  );
};
