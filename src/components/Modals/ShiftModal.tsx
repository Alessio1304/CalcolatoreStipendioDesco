import React, { useState, useEffect } from 'react';
import { useSalary } from '../../context/SalaryContext';
import { ShiftType } from '../../types/salary';
import { MONTH_NAMES } from '../../constants/defaults';
import { Sun, Sunset, Moon, Trash2, Zap, X, Calendar as CalendarIcon } from 'lucide-react';

interface ShiftModalProps {
  isOpen: boolean;
  dateStr: string | null;
  day: number | null;
  onClose: () => void;
}

export const ShiftModal: React.FC<ShiftModalProps> = ({
  isOpen,
  dateStr,
  day,
  onClose
}) => {
  const { shifts, setShift, removeShift, applyFastFill, currentDate } = useSalary();
  const [hours, setHours] = useState<number>(8);

  useEffect(() => {
    if (dateStr && shifts[dateStr]) {
      setHours(shifts[dateStr].hours);
    } else {
      setHours(8);
    }
  }, [dateStr, shifts, isOpen]);

  if (!isOpen || !dateStr || day === null) return null;

  const monthName = MONTH_NAMES[currentDate.getMonth()];
  const year = currentDate.getFullYear();
  const currentShift = shifts[dateStr];

  const handleSelectShift = (type: ShiftType) => {
    if (type === 'R') {
      removeShift(dateStr);
    } else {
      setShift(dateStr, type, hours || 8);
    }
    onClose();
  };

  const handleFastFill = () => {
    const shiftType = prompt("Inserisci il tipo di turno da applicare a tutti i feriali del mese (M, P, N) oppure R per rimuovere:", "M");
    if (!shiftType) return;
    const t = shiftType.toUpperCase() as ShiftType;
    if (!['M', 'P', 'N', 'R'].includes(t)) {
      alert("Turno non valido. Usa M, P, N oppure R.");
      return;
    }
    applyFastFill(t, hours || 8);
    onClose();
  };

  return (
    <div className={`modal ${isOpen ? 'active' : ''}`}>
      <div className="modal-content shift-pop-modal">
        <div className="modal-pop-header">
          <div className="modal-pop-title">
            <CalendarIcon size={20} className="modal-calendar-icon" />
            <span>{day} {monthName} {year}</span>
          </div>
          <button className="modal-pop-close" onClick={onClose} title="Chiudi">
            <X size={20} />
          </button>
        </div>

        <div className="shift-modal-scroll-body">
          {currentShift && (
            <div className="current-shift-status">
              <span>Turno attuale: </span>
              <strong className={`shift-status-pill shift-status-${currentShift.type}`}>
                {currentShift.type === 'M' ? 'Mattina (06-14)' :
                 currentShift.type === 'P' ? 'Pomeriggio (14-22)' :
                 currentShift.type === 'N' ? 'Notte (22-06)' : 'Riposo'}
                {' • '}{currentShift.hours}h
              </strong>
            </div>
          )}

          <div className="hours-input-container">
            <label htmlFor="shift-hours">Ore Lavorate:</label>
            <input
              type="number"
              id="shift-hours"
              value={hours}
              onChange={(e) => setHours(parseFloat(e.target.value) || 0)}
              min={0.5}
              max={24}
              step={0.5}
            />
          </div>

          <div className="shift-buttons">
            <button className="shift-btn btn-mattina" onClick={() => handleSelectShift('M')}>
              <Sun size={18} />
              <span>Mattina (06:00 - 14:00)</span>
            </button>
            <button className="shift-btn btn-pomeriggio" onClick={() => handleSelectShift('P')}>
              <Sunset size={18} />
              <span>Pomeriggio (14:00 - 22:00)</span>
            </button>
            <button className="shift-btn btn-notte" onClick={() => handleSelectShift('N')}>
              <Moon size={18} />
              <span>Notte (22:00 - 06:00)</span>
            </button>
            <button className="shift-btn btn-riposo" onClick={() => handleSelectShift('R')}>
              <Trash2 size={18} />
              <span>Riposo / Rimuovi Turno</span>
            </button>
          </div>

          <button className="btn-fast-fill-month" onClick={handleFastFill}>
            <Zap size={16} />
            <span>Applica a tutti i feriali del mese</span>
          </button>
        </div>

        <button className="btn-close" onClick={onClose}>
          Annulla
        </button>
      </div>
    </div>
  );
};
