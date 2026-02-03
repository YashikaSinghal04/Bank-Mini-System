import React from 'react';
import ReactDOM from 'react-dom/client';
import BankingSystem from './BankingSystem';
import './style.css';

ReactDOM.createRoot(document.getElementById('app') as HTMLElement).render(
  <React.StrictMode>
    <BankingSystem />
  </React.StrictMode>
);

