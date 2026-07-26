import React, { useState, useEffect } from 'react';
import { useSalary } from '../../context/SalaryContext';

interface MonthYearModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MonthYearModal: React.FC<MonthYearModalProps> = ({ isOpen, onClose }) => {
  const { currentDate, setCurrentDate } = useSalary();
  const [selectedMonth, setSelectedMonth] = useState<number>(currentDate.getMonth());
  const [selectedYear, setSelectedYear] = useState<number>(currentDate.getFullYear());

  useEffect(() => {
    setSelectedMonth(currentDate.getMonth());
    setSelectedYear(currentDate.getFullYear());
  }, [currentDate, isOpen]);

  if (!isOpen) return null;

  const currentYearNum = new Date().getFullYear();
  const years = Array.from({ length: 8 }, (_, i) => currentYearNum - 3 + i);

  const handleConfirm = () => {
    setCurrentDate(prev => {
      const next = new Date(prev);
      next.setFullYear(selectedYear);
      next.setMonth(selectedMonth);
      return next;
    });
    onClose();
  };

  return (
    <div className={`modal ${isOpen ? 'active' : ''}`}>
      <div className="modal-content" style={{ maxWidth: '320px', padding: '1.5rem' }}>
        <h3 style={{ marginBottom: '1.2rem', textAlign: 'center', fontSize: '1.25rem' }}>
          Vai a...
        </h3>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '1.5rem' }}>
          <select
            className="date-select"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value, 10))}
          >
            <option value={6}>Luglio</option>
            <option value={7}>Agosto</option>
            <option value={8}>Settembre</option>
          </select>

          <select
            className="date-select"
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value, 10))}
          >
            {years.map(y => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <button
          className="shift-btn"
          onClick={handleConfirm}
          style={{
            width: '100%',
            background: 'var(--color-blue)',
            color: 'white',
            borderColor: 'var(--color-blue)'
          }}
        >
          Conferma
        </button>

        <button className="btn-close" onClick={onClose}>
          Annulla
        </button>
      </div>
    </div>
  );
};
