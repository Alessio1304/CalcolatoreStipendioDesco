import React, { useState, useEffect } from 'react';
import { useSalary } from '../../context/SalaryContext';
import { RateSettings } from '../../types/salary';
import { Settings, Save, X, DollarSign, Clock, Moon, Sparkles, ShieldAlert, Award } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { rates, updateRates } = useSalary();
  const [formRates, setFormRates] = useState<RateSettings>(rates);

  useEffect(() => {
    setFormRates(rates);
  }, [rates, isOpen]);

  if (!isOpen) return null;

  const handleChange = (key: keyof RateSettings, value: string) => {
    setFormRates(prev => ({
      ...prev,
      [key]: parseFloat(value) || 0
    }));
  };

  const handleSave = () => {
    updateRates(formRates);
    onClose();
  };

  return (
    <div className={`modal ${isOpen ? 'active' : ''}`}>
      <div className="modal-content settings-modal-content">
        <div className="modal-pop-header">
          <div className="modal-pop-title">
            <Settings size={24} className="modal-calendar-icon" />
            <div>
              <h3>Tariffe & Compensi Orari</h3>
              <p className="modal-pop-subtitle">Imposta le tue paga orarie nette e le maggiorazioni</p>
            </div>
          </div>
          <button className="modal-pop-close" onClick={onClose} title="Chiudi">
            <X size={20} />
          </button>
        </div>

        <div className="settings-modal-body">
          {/* Section 1: Retribuzione Oraria Base & Maggiorazioni */}
          <div className="settings-section-card">
            <span className="settings-section-title">
              <Clock size={16} /> Retribuzione & Maggiorazioni
            </span>

            <div className="settings-field-group">
              <div className="field-label-row">
                <label htmlFor="set-base">Paga Base Oraria</label>
                <span className="field-hint">Compensa oraria di base</span>
              </div>
              <div className="input-with-suffix">
                <input
                  type="number"
                  id="set-base"
                  step="0.1"
                  inputMode="decimal"
                  value={formRates.base}
                  onChange={(e) => handleChange('base', e.target.value)}
                />
                <span className="suffix-badge">€ / h</span>
              </div>
            </div>

            <div className="settings-field-group">
              <div className="field-label-row">
                <label htmlFor="set-night">Maggiorazione Notturna</label>
                <span className="field-hint">Aggiunta oraria per turno notturno</span>
              </div>
              <div className="input-with-suffix">
                <input
                  type="number"
                  id="set-night"
                  step="0.1"
                  inputMode="decimal"
                  value={formRates.nightSuppl}
                  onChange={(e) => handleChange('nightSuppl', e.target.value)}
                />
                <span className="suffix-badge">€ / h</span>
              </div>
            </div>

            <div className="settings-field-group">
              <div className="field-label-row">
                <label htmlFor="set-festivo">Paga Festiva Totale</label>
                <span className="field-hint">Tariffa oraria nei giorni festivi</span>
              </div>
              <div className="input-with-suffix">
                <input
                  type="number"
                  id="set-festivo"
                  step="0.1"
                  inputMode="decimal"
                  value={formRates.festivoRate}
                  onChange={(e) => handleChange('festivoRate', e.target.value)}
                />
                <span className="suffix-badge">€ / h</span>
              </div>
            </div>
          </div>

          {/* Section 2: Accantonamenti Fine Stagione (Liquidazione & TFR) */}
          <div className="settings-section-card">
            <span className="settings-section-title">
              <Award size={16} /> Accantonamenti Fine Stagione
            </span>

            <div className="settings-field-group">
              <div className="field-label-row">
                <label htmlFor="set-liq">Quota Liquidazione Mensile</label>
                <span className="field-hint">13ª, 14ª, Ferie e Permessi non goduti</span>
              </div>
              <div className="input-with-suffix">
                <input
                  type="number"
                  id="set-liq"
                  step="0.1"
                  inputMode="decimal"
                  value={formRates.liquidazione}
                  onChange={(e) => handleChange('liquidazione', e.target.value)}
                />
                <span className="suffix-badge">€ / h</span>
              </div>
            </div>

            <div className="settings-field-group">
              <div className="field-label-row">
                <label htmlFor="set-tfr">Quota TFR Maturato</label>
                <span className="field-hint">Trattamento di Fine Rapporto orario</span>
              </div>
              <div className="input-with-suffix">
                <input
                  type="number"
                  id="set-tfr"
                  step="0.1"
                  inputMode="decimal"
                  value={formRates.tfr}
                  onChange={(e) => handleChange('tfr', e.target.value)}
                />
                <span className="suffix-badge">€ / h</span>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-actions-footer">
          <button className="btn-save-settings" onClick={handleSave}>
            <Save size={18} />
            <span>Salva Impostazioni</span>
          </button>
          <button className="btn-close" onClick={onClose}>
            Annulla
          </button>
        </div>
      </div>
    </div>
  );
};
