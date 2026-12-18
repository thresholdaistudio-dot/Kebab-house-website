import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ObsahProvider } from './contexts/ObsahContext';
import { Obsah, VYCHOZI_OBSAH } from './obsah';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

// Obsah vložený při buildu (stejný, ze kterého je předvykreslené HTML).
const vlozeny = document.getElementById('obsah-build');
let pocatecni: Obsah = VYCHOZI_OBSAH;
try {
  if (vlozeny?.textContent && vlozeny.textContent.trim().startsWith('{')) pocatecni = JSON.parse(vlozeny.textContent);
} catch {
  /* vývojový režim bez buildu */
}

const app = (
  <React.StrictMode>
    <ObsahProvider pocatecni={pocatecni}>
      <App />
    </ObsahProvider>
  </React.StrictMode>
);

if (rootElement.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}
