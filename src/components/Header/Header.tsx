import React, { useState, useEffect } from 'react';
import { useSalary } from '../../context/SalaryContext';
import { exportShiftsToCSV } from '../../utils/storage';
import { Download, Upload, Trash2, Smartphone, Settings, AlertTriangle, X, Bookmark } from 'lucide-react';

interface HeaderProps {
  onOpenSync: () => void;
  onOpenSettings: () => void;
}

const TomatoIcon: React.FC<{ size?: number; className?: string }> = ({ size = 30, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Tomato Body */}
    <circle cx="16" cy="18" r="12" fill="url(#tomatoGrad)" />
    {/* Glossy highlight */}
    <path
      d="M10.5 13.5C12 11.5 14.5 11 16 11"
      stroke="white"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.75"
    />
    {/* Stem */}
    <path
      d="M16 8.5C16 6 17.5 5 18 5"
      stroke="#15803d"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Leaf cap */}
    <path
      d="M16 8.5C13.5 7.2 10.5 8.2 9.5 9.5M16 8.5C18.5 7.2 21.5 8.2 22.5 9.5M16 8.5C14.8 10 13.8 11.8 13.8 12.8M16 8.5C17.2 10 18.2 11.8 18.2 12.8"
      stroke="#22c55e"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <radialGradient
        id="tomatoGrad"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(13 14) rotate(45) scale(15)"
      >
        <stop stopColor="#f87171" />
        <stop offset="0.65" stopColor="#ef4444" />
        <stop offset="1" stopColor="#b91c1c" />
      </radialGradient>
    </defs>
  </svg>
);

export const Header: React.FC<HeaderProps> = ({ onOpenSync, onOpenSettings }) => {
  const {
    shifts,
    resetAllShifts,
    importShifts
  } = useSalary();

  const [showIosWarning, setShowIosWarning] = useState<boolean>(false);
  const [showBookmarkModal, setShowBookmarkModal] = useState<boolean>(false);

  useEffect(() => {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    const isStandalone = (window.navigator as any).standalone;
    const isHidden = localStorage.getItem('hideIosWarning');
    if (isIOS && !isStandalone && !isHidden) {
      setShowIosWarning(true);
    }
  }, []);

  const handleDismissIosWarning = () => {
    setShowIosWarning(false);
    localStorage.setItem('hideIosWarning', 'true');
  };

  const handleExport = () => {
    if (confirm('Vuoi esportare i dati in Excel/CSV? Se premi Annulla, verrà avviata la stampa.')) {
      exportShiftsToCSV(shifts);
    } else {
      window.print();
    }
  };

  const handleBookmarkClick = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Calcolatore Stipendio Stagionale',
        text: 'Gestione turni e calcolo netto esatto',
        url: window.location.href,
      }).catch(() => {
        setShowBookmarkModal(true);
      });
    } else {
      setShowBookmarkModal(true);
    }
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (typeof imported === 'object') {
          importShifts(imported);
          alert("Dati caricati con successo!");
        }
      } catch (err) {
        alert("Errore nel caricamento del file!");
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (confirm('Sei sicuro di voler cancellare TUTTI i turni inseriti? L\'operazione è irreversibile.')) {
      resetAllShifts();
    }
  };

  return (
    <>
      {showIosWarning && (
        <div className="ios-banner">
          <AlertTriangle size={18} className="ios-icon" />
          <span>
            <strong>Attenzione (Safari/iPhone):</strong> Per salvare i dati in sicurezza, clicca su <strong>"Condividi"</strong> e scegli <strong>"Aggiungi ai Segnalibri"</strong> o <strong>"Aggiungi alla schermata Home"</strong>.
          </span>
          <button onClick={handleDismissIosWarning} className="ios-close" title="Chiudi">
            <X size={18} />
          </button>
        </div>
      )}

      <header className="aesthetic-hero-header">
        <div className="hero-brand">
          <div className="brand-icon-box tomato-icon-box" title="Pomodoro Icon">
            <TomatoIcon size={34} />
          </div>
          <div className="brand-text">
            <div className="brand-title-row">
              <h1>Calcolatore Stipendio</h1>
            </div>
            <p className="brand-subtitle">Gestione turni, calcolo netto esatto & simulatore NASpI / ISEE</p>
          </div>
        </div>

        <div className="hero-actions-bar">
          <button className="glass-action-btn btn-bookmark" onClick={handleBookmarkClick} title="Aggiungi ai Segnalibri">
            <Bookmark size={16} />
            <span>Segnalibro</span>
          </button>

          <button className="glass-action-btn btn-export" onClick={handleExport} title="Esporta CSV / Stampa">
            <Download size={16} />
            <span>Salva</span>
          </button>

          <label className="glass-action-btn btn-import" title="Importa file JSON">
            <Upload size={16} />
            <span>Carica</span>
            <input
              type="file"
              accept=".json"
              onChange={handleFileImport}
              style={{ display: 'none' }}
            />
          </label>

          <button className="glass-action-btn btn-sync" onClick={onOpenSync} title="Sincronizza Dispositivi tramite QR">
            <Smartphone size={16} />
            <span>Sync</span>
          </button>

          <button className="glass-action-btn btn-settings" onClick={onOpenSettings} title="Impostazioni Tariffe Orarie">
            <Settings size={16} />
            <span>Tariffe</span>
          </button>

          <button className="glass-action-btn btn-reset-subtle" onClick={handleReset} title="Reset di tutti i turni">
            <Trash2 size={16} />
          </button>
        </div>
      </header>

      {/* Modal Guida Segnalibro */}
      <div className={`modal ${showBookmarkModal ? 'active' : ''}`}>
        <div className="modal-content settings-modal-content">
          <div className="modal-pop-header">
            <div className="modal-pop-title">
              <Bookmark className="modal-calendar-icon" size={24} />
              <div>
                <h3>Aggiungi ai Segnalibri</h3>
                <p className="modal-pop-subtitle">Salva il sito per accedervi in 1 click</p>
              </div>
            </div>
            <button className="modal-pop-close" onClick={() => setShowBookmarkModal(false)}>
              <X size={20} />
            </button>
          </div>

          <div className="settings-modal-body">
            <div className="settings-section-card">
              <div className="settings-section-title">📱 Su iPhone / iPad (Safari)</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                1. Clicca sull'icona <strong>Condividi 📤</strong> in basso al centro.<br />
                2. Seleziona <strong>"Aggiungi ai Segnalibri 🔖"</strong> oppure <strong>"Aggiungi alla schermata Home 📲"</strong>.
              </p>
            </div>

            <div className="settings-section-card">
              <div className="settings-section-title">🤖 Su Android (Chrome)</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                1. Clicca sui <strong>3 pallini ⠇</strong> in alto a destra.<br />
                2. Seleziona l'icona Stella ⭐️ <strong>"Aggiungi ai preferiti"</strong> oppure <strong>"Aggiungi a schermata Home"</strong>.
              </p>
            </div>

            <div className="settings-section-card">
              <div className="settings-section-title">💻 Su Computer (Mac / Windows)</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                Premi la scorciatoia da tastiera <strong>Cmd + D</strong> (su Mac) oppure <strong>Ctrl + D</strong> (su Windows) per salvare subito la pagina tra i Preferiti del tuo browser.
              </p>
            </div>
          </div>

          <div className="modal-actions-footer">
            <button className="btn-save-settings" onClick={() => setShowBookmarkModal(false)}>
              Ho capito
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
