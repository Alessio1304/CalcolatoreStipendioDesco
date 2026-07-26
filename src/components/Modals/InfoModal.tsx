import React from 'react';
import { useSalary } from '../../context/SalaryContext';
import { formatCurrency } from '../../utils/calculator';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  const { rates } = useSalary();

  if (!isOpen) return null;

  return (
    <div className={`modal ${isOpen ? 'active' : ''}`}>
      <div className="modal-content" style={{ maxWidth: '480px' }}>
        <h3>Come viene calcolato?</h3>
        <ul className="info-list">
          <li>
            <strong>Paga Base:</strong> {formatCurrency(rates.base)} lordi / ora
          </li>
          <li>
            <strong>Liquidazione Mensile (Ferie, 13a, 14a):</strong> +{formatCurrency(rates.liquidazione)} lordi / ora
          </li>
          <li>
            <strong>Maggiorazione Notturna (22:00 - 06:00):</strong> +{formatCurrency(rates.nightSuppl)} lordi / ora
          </li>
          <li>
            <strong>Maggiorazione Festiva (Domeniche e festivi):</strong> Tariffa oraria elevata a {formatCurrency(rates.festivoRate)} lordi / ora
          </li>
          <li>
            <strong>Bonus Ferragosto:</strong> {formatCurrency(rates.ferragostoBonus)} lordi
          </li>
          <li>
            <strong>Trattenute INPS:</strong> -{(rates.inpsRate * 100).toFixed(2)}% sul lordo generato
          </li>
          <li>
            <strong>TFR:</strong> Maturazione di circa {formatCurrency(rates.tfr)} netti / ora
          </li>
        </ul>

        <div
          style={{
            background: 'rgba(14, 178, 187, 0.1)',
            borderLeft: '4px solid var(--color-teal)',
            padding: '12px',
            margin: '15px 0',
            borderRadius: '4px',
            fontSize: '0.85rem',
            lineHeight: 1.4
          }}
        >
          <strong style={{ color: 'var(--color-teal)', display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>
            Perché la busta vera di Luglio/Agosto è più bassa?
          </strong>
          Il simulatore calcola il netto "pulito" togliendo solo l'INPS perché, avendo un reddito stagionale esentasse, <strong>non devi pagare l'IRPEF</strong>.<br /><br />
          Il commercialista però ti tratterrà <em>provvisoriamente</em> circa 100-120€ di IRPEF a Luglio e ad Agosto.<br />
          Niente paura: a Settembre farà il <strong>Conguaglio</strong> e ti <strong>rimborserà in un colpo solo</strong> tutte le trattenute precedenti direttamente nell'ultima busta paga!
        </div>

        <button className="btn-close" onClick={onClose}>
          Chiudi Dettagli
        </button>
      </div>
    </div>
  );
};
