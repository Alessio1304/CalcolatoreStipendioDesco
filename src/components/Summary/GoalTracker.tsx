import React, { useState, useEffect } from 'react';
import { useSalary } from '../../context/SalaryContext';
import { formatCurrency } from '../../utils/calculator';

export const GoalTracker: React.FC = () => {
  const { goal, updateGoal, summary } = useSalary();
  const [inputVal, setInputVal] = useState<string>(goal ? goal.toString() : '');

  useEffect(() => {
    setInputVal(goal ? goal.toString() : '');
  }, [goal]);

  const handleSave = () => {
    const parsed = parseFloat(inputVal) || 0;
    updateGoal(parsed);
  };

  const currentNet = summary.totaleNettoSpalmato;
  const perc = goal > 0 ? Math.min(100, (currentNet / goal) * 100) : 0;

  return (
    <div
      id="goal-section"
      style={{
        marginBottom: '1rem',
        padding: '1rem',
        background: 'var(--bg-color)',
        borderRadius: '12px',
        border: '1px solid var(--border-color)'
      }}
    >
      <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>
        Obiettivo Stagionale Netto (€)
      </label>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
        <input
          type="decimal"
          inputMode="decimal"
          id="goal-input"
          placeholder="Es. 5000"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          style={{
            flex: 1,
            padding: '0.4rem',
            borderRadius: '6px',
            border: '1px solid var(--border-color)',
            background: 'var(--surface)',
            color: 'var(--text)'
          }}
        />
        <button
          id="btn-save-goal"
          onClick={handleSave}
          style={{
            padding: '0 12px',
            background: 'var(--color-blue)',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '0.85rem'
          }}
        >
          Salva
        </button>
      </div>
      <div style={{ width: '100%', height: '10px', background: 'rgba(0,0,0,0.1)', borderRadius: '10px', overflow: 'hidden' }}>
        <div
          id="goal-progress-bar"
          style={{
            height: '100%',
            width: `${perc}%`,
            background: 'var(--color-green)',
            transition: 'width 0.5s ease'
          }}
        />
      </div>
      <div id="goal-text" style={{ fontSize: '0.75rem', textAlign: 'right', marginTop: '4px', fontWeight: 'bold', color: 'var(--color-teal)' }}>
        {goal > 0 ? `${perc.toFixed(1)}% di ${formatCurrency(goal)}` : 'Nessun obiettivo impostato'}
      </div>
    </div>
  );
};
