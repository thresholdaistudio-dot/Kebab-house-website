import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { ObsahProvider } from './contexts/ObsahContext';
import { Obsah } from './obsah';

export { jsonLd, souhrnDoby, seskupitDoby, VYCHOZI_OBSAH, ADRESA, ROZVOZ } from './obsah';

export function render(obsah: Obsah): string {
  return renderToString(
    <React.StrictMode>
      <ObsahProvider pocatecni={obsah}>
        <App />
      </ObsahProvider>
    </React.StrictMode>
  );
}
