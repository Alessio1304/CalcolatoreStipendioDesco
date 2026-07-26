import React from 'react';
import { useSalary } from '../../context/SalaryContext';
import { ShiftType } from '../../types/salary';
import { Undo, Redo, Clock } from 'lucide-react';

export const SidebarTools: React.FC = () => {
  const {
    activeTool,
    setActiveTool,
    quickHours,
    setQuickHours,
    undo,
    redo,
    canUndo,
    canRedo
  } = useSalary();

  const handleToolClick = (tool: ShiftType | 'EDIT') => {
    setActiveTool(tool);
  };

  return (
    <div className="horizontal-tool-ribbon">
      <div className="tool-group">
        <span className="tool-group-label">Turno Rapido:</span>
        <div className="tool-buttons-row">
          <button
            className={`tool-btn ${activeTool === 'M' ? 'active' : ''}`}
            data-tool="M"
            onClick={() => handleToolClick('M')}
          >
            Mattina
          </button>
          <button
            className={`tool-btn ${activeTool === 'P' ? 'active' : ''}`}
            data-tool="P"
            onClick={() => handleToolClick('P')}
          >
            Pomeriggio
          </button>
          <button
            className={`tool-btn ${activeTool === 'N' ? 'active' : ''}`}
            data-tool="N"
            onClick={() => handleToolClick('N')}
          >
            Notte
          </button>
          <button
            className={`tool-btn ${activeTool === 'R' ? 'active' : ''}`}
            data-tool="R"
            onClick={() => handleToolClick('R')}
          >
            Rimuovi
          </button>
          <button
            className={`tool-btn ${activeTool === 'EDIT' ? 'active' : ''}`}
            data-tool="EDIT"
            onClick={() => handleToolClick('EDIT')}
          >
            Apri Menu
          </button>
        </div>
      </div>

      <div className="tool-group quick-hours-group">
        <label htmlFor="quick-hours-input" className="quick-hours-label">
          <Clock size={15} />
          <span>Ore base:</span>
        </label>
        <input
          type="number"
          id="quick-hours-input"
          value={quickHours}
          onChange={(e) => setQuickHours(parseFloat(e.target.value) || 0)}
          min={0.5}
          max={24}
          step={0.5}
          className="quick-hours-field"
        />
      </div>

      <div className="tool-group history-buttons-group">
        <button
          className="tool-btn action-circle-btn"
          onClick={undo}
          disabled={!canUndo}
          style={{ opacity: canUndo ? 1 : 0.4, pointerEvents: canUndo ? 'auto' : 'none' }}
          title="Annulla ultima modifica"
        >
          <Undo size={16} />
        </button>
        <button
          className="tool-btn action-circle-btn"
          onClick={redo}
          disabled={!canRedo}
          style={{ opacity: canRedo ? 1 : 0.4, pointerEvents: canRedo ? 'auto' : 'none' }}
          title="Ripristina modifica"
        >
          <Redo size={16} />
        </button>
      </div>
    </div>
  );
};
