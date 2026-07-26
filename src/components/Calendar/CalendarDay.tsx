import React from 'react';
import { ShiftData } from '../../types/salary';

interface CalendarDayProps {
  day: number | null;
  dateStr?: string;
  isFest?: boolean;
  shiftData?: ShiftData;
  onClick?: () => void;
}

export const CalendarDay: React.FC<CalendarDayProps> = ({
  day,
  isFest,
  shiftData,
  onClick
}) => {
  if (day === null) {
    return <div className="calendar-day empty" />;
  }

  const shiftClass = shiftData ? `shift-bg-${shiftData.type}` : '';
  const festivoClass = isFest ? 'is-festivo' : '';

  return (
    <div
      className={`calendar-day ${festivoClass} ${shiftClass}`}
      onClick={onClick}
    >
      <div className="calendar-day-header">
        <span className="day-number">{day}</span>
        {isFest && <span className="festivo-badge" title="Giorno Festivo">+Festivo</span>}
      </div>

      {shiftData ? (
        <div className="shift-badge-container">
          <span className="shift-pill">
            <strong className="shift-type-letter">{shiftData.type}</strong>
            <span className="shift-hours-text">{shiftData.hours}h</span>
          </span>
        </div>
      ) : (
        <div className="empty-day-placeholder" />
      )}
    </div>
  );
};
