import React, { useState } from 'react';
import { useSalary } from '../../context/SalaryContext';
import { calculateSeasonalStats, calculateIseeImpact, formatCurrency } from '../../utils/calculator';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({ isOpen, onClose }) => {
  const { shifts, rates } = useSalary();
  const [familySize, setFamilySize] = useState<string>("3");

  if (!isOpen) return null;

  const stats = calculateSeasonalStats(shifts, rates);
  const iseeImpact = calculateIseeImpact(stats.totalNet, familySize);

  return (
    <div className={`modal ${isOpen ? 'active' : ''}`}>
      <div className="modal-content" style={{ maxWidth: '450px' }}>
        <h3 style={{ color: 'var(--color-blue)', marginBottom: '1rem' }}>
          📊 Statistiche Stagione
        </h3>

        <div className="naspi-results" style={{ marginBottom: '1.5rem' }}>
          <div className="naspi-res-row">
            <span>Media Netta Giornaliera:</span>
            <strong>{formatCurrency(stats.dailyAvg)}</strong>
          </div>
          <div className="naspi-res-row">
            <span>Giorno più Produttivo:</span>
            <strong>{stats.bestDay}</strong>
          </div>
          <div className="naspi-res-row">
            <span>Notti Lavorate:</span>
            <strong>{stats.nightsTotal}</strong>
          </div>
          <div className="naspi-res-row">
            <span>Proiezione Mensile Netta:</span>
            <strong style={{ color: 'var(--color-teal)' }}>
              {formatCurrency(stats.projection)}
            </strong>
          </div>
        </div>

        <h3 style={{ color: 'var(--color-pink)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
          🏛️ Simulatore ISEE (Stimato)
        </h3>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          Inserisci i componenti del tuo nucleo familiare. Questa stima indica di quanto si alzerà approssimativamente il valore ISEE grazie a questi introiti estivi.
        </p>

        <div className="naspi-inputs" style={{ gridTemplateColumns: '1fr' }}>
          <div className="naspi-input-group">
            <label>Componenti Nucleo Familiare</label>
            <select
              id="isee-family-size"
              value={familySize}
              onChange={(e) => setFamilySize(e.target.value)}
              style={{
                width: '100%',
                padding: '0.4rem',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                background: 'var(--surface)',
                color: 'var(--text)'
              }}
            >
              <option value="1">1 Persona (Scala 1.0)</option>
              <option value="2">2 Persone (Scala 1.57)</option>
              <option value="3">3 Persone (Scala 2.04)</option>
              <option value="4">4 Persone (Scala 2.46)</option>
              <option value="5">5+ Persone (Scala 2.85)</option>
            </select>
          </div>
        </div>

        <div className="naspi-results" style={{ background: 'rgba(233,103,162,0.05)', borderColor: 'rgba(233,103,162,0.2)' }}>
          <div className="naspi-res-row">
            <span>Incremento Stimato ISEE:</span>
            <strong style={{ color: 'var(--color-pink)', fontSize: '1.2rem' }}>
              + {formatCurrency(iseeImpact)}
            </strong>
          </div>
        </div>

        <button className="btn-close" onClick={onClose} style={{ marginTop: '1rem' }}>
          Chiudi
        </button>
      </div>
    </div>
  );
};
