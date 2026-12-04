import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// 1. Le CSS du design system, importé une seule fois pour toute l'application.
//    Remplacez @votre-pseudo/agora-ds par le nom de VOTRE package.
import '@votre-pseudo/agora-ds/styles.css';
import './app.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
