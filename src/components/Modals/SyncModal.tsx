import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { useSalary } from '../../context/SalaryContext';
import { encodeShiftsToBase64, decodeShiftsFromBase64 } from '../../utils/storage';

interface SyncModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SyncModal: React.FC<SyncModalProps> = ({ isOpen, onClose }) => {
  const { shifts, importShifts } = useSalary();
  const [importText, setImportText] = useState<string>('');
  const [qrError, setQrError] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const exportStr = encodeShiftsToBase64(shifts);

  useEffect(() => {
    if (isOpen && canvasRef.current) {
      const baseUrl = window.location.href.split('?')[0];
      const importUrl = baseUrl + "?import=" + exportStr;

      QRCode.toCanvas(canvasRef.current, importUrl, { width: 150, margin: 1 }, (err) => {
        if (err) {
          setQrError(true);
        } else {
          setQrError(false);
        }
      });
    }
  }, [isOpen, exportStr]);

  if (!isOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(exportStr);
    alert('Codice copiato negli appunti!');
  };

  const handleApplyImport = () => {
    const txt = importText.trim();
    if (!txt) return;
    const parsed = decodeShiftsFromBase64(txt);
    if (parsed) {
      importShifts(parsed);
      setImportText('');
      onClose();
      alert('Turni importati con successo!');
    } else {
      alert('Codice non valido o corrotto.');
    }
  };

  return (
    <div className={`modal ${isOpen ? 'active' : ''}`}>
      <div className="modal-content" style={{ maxWidth: '450px' }}>
        <h3>Sincronizza Dispositivi</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem', textAlign: 'center' }}>
          Usa queste opzioni per trasferire i tuoi turni tra PC e Smartphone.
        </p>

        <div style={{ background: 'var(--bg-color)', padding: '1rem', borderRadius: '10px', marginBottom: '1rem', textAlign: 'center' }}>
          <h4 style={{ marginBottom: '0.5rem', color: 'var(--color-blue)' }}>Esporta Dati</h4>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', padding: '10px', background: 'white', borderRadius: '10px' }}>
            {qrError ? (
              <span style={{ fontSize: '0.75rem', color: 'var(--color-pink)' }}>
                Troppi turni per generare il QR. Usa il testo!
              </span>
            ) : (
              <canvas ref={canvasRef} />
            )}
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            Oppure copia questo codice testuale:
          </p>
          <textarea
            readOnly
            value={exportStr}
            style={{
              width: '100%',
              height: '60px',
              fontSize: '0.7rem',
              padding: '5px',
              borderRadius: '6px',
              border: '1px solid var(--border-color)',
              resize: 'none'
            }}
          />
          <button
            className="shift-btn"
            onClick={handleCopyCode}
            style={{
              background: 'var(--color-teal)',
              color: 'white',
              borderColor: 'var(--color-teal)',
              padding: '5px 10px',
              fontSize: '0.8rem',
              marginTop: '5px'
            }}
          >
            Copia Codice
          </button>
        </div>

        <div style={{ background: 'var(--bg-color)', padding: '1rem', borderRadius: '10px' }}>
          <h4 style={{ marginBottom: '0.5rem', color: 'var(--color-pink)' }}>Importa Dati</h4>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            Incolla qui il codice ricevuto:
          </p>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            style={{
              width: '100%',
              height: '60px',
              fontSize: '0.7rem',
              padding: '5px',
              borderRadius: '6px',
              border: '1px solid var(--border-color)',
              resize: 'none'
            }}
          />
          <button
            className="shift-btn"
            onClick={handleApplyImport}
            style={{
              width: '100%',
              background: 'var(--color-pink)',
              color: 'white',
              borderColor: 'var(--color-pink)',
              marginTop: '10px'
            }}
          >
            Sovrascrivi e Importa
          </button>
        </div>

        <button className="btn-close" onClick={onClose} style={{ marginTop: '1rem' }}>
          Chiudi
        </button>
      </div>
    </div>
  );
};
