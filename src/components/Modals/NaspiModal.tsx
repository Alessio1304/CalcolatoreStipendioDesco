import React from 'react';
import { useSalary } from '../../context/SalaryContext';
import { calculateNaspi, formatCurrency } from '../../utils/calculator';

interface NaspiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NaspiModal: React.FC<NaspiModalProps> = ({ isOpen, onClose }) => {
  const { currentDate, shifts, rates } = useSalary();

  if (!isOpen) return null;

  const currentYear = currentDate.getFullYear();
  const naspiData = calculateNaspi(currentYear, shifts, rates);

  return (
    <div className={`modal ${isOpen ? 'active' : ''}`}>
      <div className="modal-content" style={{ maxWidth: '480px' }}>
        <h3>Simulatore NASpI</h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem', textAlign: 'center' }}>
          Calcolo stimato esclusivamente sulla stagione attualmente visualizzata ({currentYear}).
        </p>

        <div className="naspi-inputs">
          <div className="naspi-input-group">
            <label>Imponibile Annuale Maturato</label>
            <input type="text" value={formatCurrency(naspiData.currentImp)} readOnly />
          </div>
          <div className="naspi-input-group">
            <label>Settimane Contributive Annuali</label>
            <input type="text" value={naspiData.currentWeeks.toFixed(2)} readOnly />
          </div>
        </div>

        <div className="naspi-results">
          <h4>Risultato Stimato</h4>
          <div className="naspi-res-row">
            <span>Durata Spettante:</span>
            <strong>{naspiData.durataGiorni.toFixed(0)} giorni</strong>
          </div>
          <div className="naspi-res-row">
            <span>Assegno Mensile:</span>
            <strong>{formatCurrency(naspiData.assegnoMensile)}</strong>
          </div>
          <div className="divider" style={{ margin: '0.5rem 0', background: 'rgba(14, 178, 187, 0.2)' }} />
          <div className="naspi-res-row" style={{ fontSize: '1rem' }}>
            <span>Totale Complessivo:</span>
            <strong style={{ color: 'var(--color-teal)' }}>
              {formatCurrency(naspiData.totaleComplessivo)}
            </strong>
          </div>
        </div>

        <button className="btn-close" onClick={onClose}>
          Chiudi Simulatore
        </button>
      </div>
    </div>
  );
};
