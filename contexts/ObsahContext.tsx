import React, { createContext, useContext, useEffect, useState } from 'react';
import { Obsah, VYCHOZI_OBSAH, jsonLd } from '../obsah';

const ObsahContext = createContext<Obsah>(VYCHOZI_OBSAH);

/**
 * Web se vykreslí hned s obsahem vloženým při buildu (rychlé a čitelné pro vyhledávače),
 * pak si stáhne aktuální obsah z /api/obsah. Když ho majitel mezitím v adminu změnil, přepne se.
 */
export const ObsahProvider: React.FC<{ pocatecni: Obsah; children: React.ReactNode }> = ({ pocatecni, children }) => {
  const [obsah, setObsah] = useState<Obsah>(pocatecni);

  useEffect(() => {
    let zruseno = false;
    fetch('/api/obsah')
      .then((r) => (r.status === 200 ? r.json() : null))
      .then((novy: Obsah | null) => {
        if (zruseno || !novy || !Array.isArray(novy.menu)) return;
        if (JSON.stringify(novy) === JSON.stringify(pocatecni)) return;
        setObsah(novy);
        const ld = document.getElementById('ld-restaurace');
        if (ld) ld.textContent = JSON.stringify(jsonLd(novy, window.location.origin));
      })
      .catch(() => {});
    return () => {
      zruseno = true;
    };
  }, [pocatecni]);

  return <ObsahContext.Provider value={obsah}>{children}</ObsahContext.Provider>;
};

export const useObsah = () => useContext(ObsahContext);
