import React from 'react';
import { useSalary } from '../../context/SalaryContext';
import { formatCurrency } from '../../utils/calculator';
import { GoalTracker } from './GoalTracker';
import { BreakdownChart } from './BreakdownChart';
import { Info, Calculator, BarChart3, HelpCircle } from 'lucide-react';

interface SummaryPanelProps {
  onOpenInfo: () => void;
  onOpenNaspi: () => void;
  onOpenStats: () => void;
}

export const SummaryPanel: React.FC<SummaryPanelProps> = ({
  onOpenInfo,
  onOpenNaspi,
  onOpenStats
}) => {
  const { summary } = useSalary();

  return (
    <div className="summary-dashboard card">
      <div className="summary-dashboard-header">
        <h2>Riepilogo & Risultati Calcolo Stipendio</h2>
        <p className="summary-subtitle">Panoramica completa dei compensi stagionali e delle opzioni di simulazione</p>
      </div>

      <div className="summary-dashboard-grid">
        {/* Column 1: Grandi Cifre Netto & Goal Tracker */}
        <div className="dashboard-col col-primary-net">
          <div className="net-estimate net-reale-card">
            <span className="net-card-title">
              Netto in Busta Mensile (Reale)
            </span>
            <span className="net-card-value">{formatCurrency(summary.totaleNettoReale)}</span>
            <span className="net-card-subtitle">Erogazione effettiva mensile</span>
          </div>

          <div className="net-estimate net-spalmato-card">
            <span className="net-card-title">Netto Globale Spalmato</span>
            <span className="net-card-value">{formatCurrency(summary.totaleNettoSpalmato)}</span>
            <span className="net-card-subtitle">Inclusi TFR e Liquidazione fine stagione</span>
          </div>

          <GoalTracker />
        </div>

        {/* Column 2: Dettaglio Retribuzione Voce per Voce */}
        <div className="dashboard-col col-breakdown-details">
          <h3 className="col-title">Dettaglio Compensi</h3>

          <div className="summary-item">
            <span>Ore Totali Lavorate</span>
            <span>{summary.totalHours} h</span>
          </div>

          <div className="summary-item">
            <span>Paga Base Reale</span>
            <span>{formatCurrency(summary.totalBase)}</span>
          </div>

          <div className="summary-item">
            <span>Maggiorazione Notte</span>
            <span>{formatCurrency(summary.totalNightSuppl)}</span>
          </div>

          <div className="summary-item">
            <span>Maggiorazione Festiva</span>
            <span>{formatCurrency(summary.totalFestivoSuppl)}</span>
          </div>

          {summary.ferragostoBonus > 0 && (
            <div className="summary-item ferragosto-item">
              <span>Bonus Ferragosto</span>
              <span>{formatCurrency(summary.ferragostoBonus)}</span>
            </div>
          )}

          <div className="summary-item highlight">
            <span>Liquidazione (13ª, 14ª, Ferie)</span>
            <span>{formatCurrency(summary.totalLiquidazione)}</span>
          </div>

          <div className="summary-item highlight">
            <span>TFR Maturo</span>
            <span>{formatCurrency(summary.totalTfr)}</span>
          </div>

          <div className="divider" />

          <div className="summary-total">
            <span>Lordo Complessivo Stimato</span>
            <span>{formatCurrency(summary.totalGross)}</span>
          </div>
        </div>

        {/* Column 3: Grafico & Strumenti Analisi */}
        <div className="dashboard-col col-chart-actions">
          <h3 className="col-title">Ripartizione & Moduli</h3>

          <BreakdownChart />

          <div className="actions-button-stack">
            <button className="btn-info-calcolo" onClick={onOpenInfo}>
              <Info size={18} />
              <span>Dettagli Calcolo</span>
            </button>

            <button className="btn-naspi" onClick={onOpenNaspi}>
              <Calculator size={18} />
              <span>Simulatore NASpI</span>
            </button>

            <button
              className="btn-naspi btn-stats-blue"
              onClick={onOpenStats}
            >
              <BarChart3 size={18} />
              <span>Statistiche & ISEE</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
