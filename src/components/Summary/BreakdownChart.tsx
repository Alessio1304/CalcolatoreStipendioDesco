import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { useSalary } from '../../context/SalaryContext';

ChartJS.register(ArcElement, Tooltip, Legend);

export const BreakdownChart: React.FC = () => {
  const { summary, isDarkEffective } = useSalary();

  const textColor = isDarkEffective ? '#f8fafc' : '#0f172a';

  const data = {
    labels: ['Base', 'Notte', 'Festivo', 'Liq.', 'TFR'],
    datasets: [
      {
        data: [
          summary.totalBase,
          summary.totalNightSuppl,
          summary.totalFestivoSuppl,
          summary.totalLiquidazione,
          summary.totalTfr
        ],
        backgroundColor: ['#6366f1', '#0f172a', '#ec4899', '#0d9488', '#10b981'],
        borderWidth: 0
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          color: textColor,
          font: { size: 10 }
        }
      }
    }
  };

  return (
    <div style={{ width: '100%', height: '160px', marginBottom: '1rem' }}>
      <Doughnut data={data} options={options} />
    </div>
  );
};
