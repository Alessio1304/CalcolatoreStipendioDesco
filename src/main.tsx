import React from 'react';
import ReactDOM from 'react-dom/client';
import { SalaryProvider } from './context/SalaryContext';
import { AppContent } from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <SalaryProvider>
      <AppContent />
    </SalaryProvider>
  </React.StrictMode>
);
