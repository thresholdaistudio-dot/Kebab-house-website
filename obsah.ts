// Obsah webu, který si majitel mění sám v /admin (menu, ceny, otevírací doba, fotky).
// Tady jsou výchozí hodnoty: web je použije, dokud v adminu nikdo nic neuloží.
// Uložený obsah žije v Netlify Blobs a web ho čte z /api/obsah.
import { MENU_ITEMS } from './constants';
import { MenuItem } from './types';

export type DenKod = 'po' | 'ut' | 'st' | 'ct' | 'pa' | 'so' | 'ne';

export interface Den {
  den: DenKod;
  zavreno: boolean;
  od: string; // "09:00"
  do: string; // "24:00"
}

export interface Obsah {
  verze: number;
  upraveno?: string; // ISO datum posledního uložení
  menu: MenuItem[];
  oteviraciDoba: Den[];
  heroFoto: string;
  galerie: string[];
}

export const DNY: { kod: DenKod; nazev: string; schema: string }[] = [
  { kod: 'po', nazev: 'Pondělí', schema: 'Monday' },
  { kod: 'ut', nazev: 'Úterý', schema: 'Tuesday' },
  { kod: 'st', nazev: 'Středa', schema: 'Wednesday' },
  { kod: 'ct', nazev: 'Čtvrtek', schema: 'Thursday' },
  { kod: 'pa', nazev: 'Pátek', schema: 'Friday' },
  { kod: 'so', nazev: 'Sobota', schema: 'Saturday' },
  { kod: 'ne', nazev: 'Neděle', schema: 'Sunday' },
];

export const KATEGORIE: { id: MenuItem['category']; label: string }[] = [
  { id: 'kebab', label: 'Kebaby' },
  { id: 'burger', label: 'Burgery' },
  { id: 'box', label: 'Boxy' },
  { id: 'sides', label: 'Přílohy' },
  { id: 'drinks', label: 'Nápoje' },
];

// Otevírací doba ověřená na Google Mapách 18. 12. 2026: po–pá 9–24, so–ne 10–24.
const den = (d: DenKod, od: string, doo: string): Den => ({ den: d, zavreno: false, od, do: doo });

export const VYCHOZI_OBSAH: Obsah = {
  verze: 1,
  menu: MENU_ITEMS,
  oteviraciDoba: [
    den('po', '09:00', '24:00'),
    den('ut', '09:00', '24:00'),
    den('st', '09:00', '24:00'),
    den('ct', '09:00', '24:00'),
    den('pa', '09:00', '24:00'),
    den('so', '10:00', '24:00'),
    den('ne', '10:00', '24:00'),
  ],
  heroFoto: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=1000&auto=format&fit=crop',
  galerie: [
    'https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600&auto=format&fit=crop',
  ],
};

/** "09:00" → "9:00" */
export const hezkyCas = (c: string) => c.replace(/^0(\d)/, '$1');

const nazevDne = (k: DenKod) => DNY.find((d) => d.kod === k)!.nazev;

/** Sloučí po sobě jdoucí dny se stejnou dobou: [{day:'Pondělí – Pátek', hours:'9:00 – 24:00'}, …] */
export function seskupitDoby(doba: Den[]): { day: string; hours: string }[] {
  const out: { day: string; hours: string }[] = [];
  let i = 0;
  while (i < doba.length) {
    let j = i;
    const klic = (d: Den) => (d.zavreno ? 'x' : `${d.od}-${d.do}`);
    while (j + 1 < doba.length && klic(doba[j + 1]) === klic(doba[i])) j++;
    const day = i === j ? nazevDne(doba[i].den) : `${nazevDne(doba[i].den)} – ${nazevDne(doba[j].den)}`;
    const hours = doba[i].zavreno ? 'Zavřeno' : `${hezkyCas(doba[i].od)} – ${hezkyCas(doba[i].do)}`;
    out.push({ day, hours });
    i = j + 1;
  }
  return out;
}

/** Krátký souhrn na jeden řádek: "Po–Pá 9:00–24:00 · So–Ne 10:00–24:00" */
export function souhrnDoby(doba: Den[]): string {
  const zkr: Record<DenKod, string> = { po: 'Po', ut: 'Út', st: 'St', ct: 'Čt', pa: 'Pá', so: 'So', ne: 'Ne' };
  const out: string[] = [];
  let i = 0;
  while (i < doba.length) {
    let j = i;
    const klic = (d: Den) => (d.zavreno ? 'x' : `${d.od}-${d.do}`);
    while (j + 1 < doba.length && klic(doba[j + 1]) === klic(doba[i])) j++;
    const dny = i === j ? zkr[doba[i].den] : `${zkr[doba[i].den]}–${zkr[doba[j].den]}`;
    const cas = doba[i].zavreno ? 'zavřeno' : `${hezkyCas(doba[i].od)}–${hezkyCas(doba[i].do)}`;
    out.push(`${dny} ${cas}`);
    i = j + 1;
  }
  return out.join(' · ');
}

/** Dnešní doba podle pražského času, nebo null když je dnes zavřeno. */
export function dnesniDoba(doba: Den[], datum = new Date()): string | null {
  const jmeno = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Europe/Prague' }).format(datum);
  const mapa: Record<string, DenKod> = { Mon: 'po', Tue: 'ut', Wed: 'st', Thu: 'ct', Fri: 'pa', Sat: 'so', Sun: 'ne' };
  const d = doba.find((x) => x.den === mapa[jmeno]);
  if (!d || d.zavreno) return null;
  return `${d.od} - ${d.do}`;
}

export const ADRESA = {
  ulice: 'Jeremenkova 103/23',
  mesto: 'Olomouc',
  psc: '779 00',
  telefon: '+420775228697',
  geo: { lat: 49.5918428, lng: 17.2784381 },
  mapa: 'https://maps.google.com/?cid=7574855418498466284',
};

export const ROZVOZ = [
  'https://wolt.com/cs/cze/olomouc/restaurant/kurdsk-kebab-olomouc',
  'https://www.foodora.cz/restaurant/dgfh/kurdsky-kebab-olomouc-dgfh',
  'https://food.bolt.eu/en/432-olomouc/p/108970-kurdsky-kebab-olomouc/',
];

/** Strukturovaná data pro Google a AI vyhledávače (schema.org Restaurant). */
export function jsonLd(obsah: Obsah, url: string) {
  const zaklad = url.replace(/\/$/, '');
  const absolutni = (u: string) => (u.startsWith('/') ? zaklad + u : u);
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${zaklad}/#restaurace`,
    name: 'Kurdský kebab',
    alternateName: 'Kebab House Olomouc',
    url: `${zaklad}/`,
    telephone: ADRESA.telefon,
    image: absolutni(obsah.heroFoto),
    servesCuisine: ['Kebab', 'Kurdská kuchyně'],
    priceRange: '100–200 Kč',
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADRESA.ulice,
      addressLocality: ADRESA.mesto,
      postalCode: ADRESA.psc,
      addressCountry: 'CZ',
    },
    geo: { '@type': 'GeoCoordinates', latitude: ADRESA.geo.lat, longitude: ADRESA.geo.lng },
    hasMap: ADRESA.mapa,
    sameAs: ROZVOZ,
    openingHoursSpecification: obsah.oteviraciDoba
      .filter((d) => !d.zavreno)
      .map((d) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${DNY.find((x) => x.kod === d.den)!.schema}`,
        opens: d.od,
        closes: d.do === '24:00' ? '23:59' : d.do,
      })),
  };
}
