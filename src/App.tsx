import React, { useState, useRef } from 'react';
import { useSalary } from './context/SalaryContext';
import { Header } from './components/Header/Header';
import { CalendarGrid } from './components/Calendar/CalendarGrid';
import { SummaryPanel } from './components/Summary/SummaryPanel';
import { ShiftModal } from './components/Modals/ShiftModal';
import { InfoModal } from './components/Modals/InfoModal';
import { NaspiModal } from './components/Modals/NaspiModal';
import { StatsModal } from './components/Modals/StatsModal';
import { SettingsModal } from './components/Modals/SettingsModal';
import { SyncModal } from './components/Modals/SyncModal';
import { MonthYearModal } from './components/Modals/MonthYearModal';
import { PayslipTemplate } from './components/PDF/PayslipTemplate';
import { generatePayslipPDF } from './utils/pdfGenerator';
import { MONTH_NAMES_UPPER } from './constants/defaults';

export const AppContent: React.FC = () => {
  const { currentDate } = useSalary();

  // Modals state
  const [activeModal, setActiveModal] = useState<
    'SHIFT' | 'INFO' | 'NASPI' | 'STATS' | 'SETTINGS' | 'SYNC' | 'MONTH_YEAR' | null
  >(null);

  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedDateStr, setSelectedDateStr] = useState<string | null>(null);

  const payslipRef = useRef<HTMLDivElement | null>(null);

  const handleOpenDayModal = (dateStr: string, day: number) => {
    setSelectedDateStr(dateStr);
    setSelectedDay(day);
    setActiveModal('SHIFT');
  };

  const handleCloseModal = () => {
    setActiveModal(null);
    setSelectedDay(null);
    setSelectedDateStr(null);
  };

  const handleGeneratePDF = async () => {
    if (!payslipRef.current) return;
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const filename = `Busta_Paga_${MONTH_NAMES_UPPER[month]}_${year}.pdf`;

    try {
      await generatePayslipPDF(payslipRef.current.parentElement as HTMLElement, filename);
    } catch (e) {
      console.error("Error generating PDF", e);
      window.print();
    }
  };

  return (
    <div className="app-container">
      <Header
        onOpenSync={() => setActiveModal('SYNC')}
        onOpenSettings={() => setActiveModal('SETTINGS')}
      />

      {/* TOP SECTION: Full-Width Clean Calendar (Pop-up interaction on day click) */}
      <section className="calendar-section card">
        <CalendarGrid
          onOpenDayModal={handleOpenDayModal}
          onOpenMonthYearModal={() => setActiveModal('MONTH_YEAR')}
          onGeneratePDF={handleGeneratePDF}
        />
      </section>

      {/* BOTTOM SECTION: Full Width Results & Statistics Dashboard */}
      <section className="summary-section">
        <SummaryPanel
          onOpenInfo={() => setActiveModal('INFO')}
          onOpenNaspi={() => setActiveModal('NASPI')}
          onOpenStats={() => setActiveModal('STATS')}
        />
      </section>

      {/* Modals */}
      <ShiftModal
        isOpen={activeModal === 'SHIFT'}
        dateStr={selectedDateStr}
        day={selectedDay}
        onClose={handleCloseModal}
      />

      <InfoModal
        isOpen={activeModal === 'INFO'}
        onClose={handleCloseModal}
      />

      <NaspiModal
        isOpen={activeModal === 'NASPI'}
        onClose={handleCloseModal}
      />

      <StatsModal
        isOpen={activeModal === 'STATS'}
        onClose={handleCloseModal}
      />

      <SettingsModal
        isOpen={activeModal === 'SETTINGS'}
        onClose={handleCloseModal}
      />

      <SyncModal
        isOpen={activeModal === 'SYNC'}
        onClose={handleCloseModal}
      />

      <MonthYearModal
        isOpen={activeModal === 'MONTH_YEAR'}
        onClose={handleCloseModal}
      />

      {/* Hidden Payslip PDF Template */}
      <PayslipTemplate ref={payslipRef} />
    </div>
  );
};
