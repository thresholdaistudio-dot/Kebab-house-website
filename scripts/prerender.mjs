// Po buildu předvykreslí stránku do HTML (rychlé načtení, Google i AI vyhledávače vidí celý obsah bez JavaScriptu)
// a vygeneruje sitemap.xml a llms.txt. Obsah bere z živého /api/obsah (co uložil majitel), jinak výchozí z kódu.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const koren = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.join(koren, 'dist');
const ssr = await import(pathToFileURL(path.join(koren, 'dist-ssr', 'entry-server.js')).href);
const { render, jsonLd, souhrnDoby, seskupitDoby, VYCHOZI_OBSAH, ADRESA, ROZVOZ } = ssr;

const URL_WEBU = (process.env.URL || 'https://kebabhouseolomouc.netlify.app').replace(/\/$/, '');

async function nactiObsah() {
  try {
    const r = await fetch(`${URL_WEBU}/api/obsah`, { signal: AbortSignal.timeout(5000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const o = await r.json();
    if (!Array.isArray(o.menu) || !Array.isArray(o.oteviraciDoba) || o.oteviraciDoba.length !== 7) throw new Error('neplatný obsah');
    console.log(`prerender: obsah z ${URL_WEBU}/api/obsah (upraveno ${o.upraveno || 'nikdy'})`);
    return o;
  } catch (e) {
    console.log(`prerender: živý obsah nedostupný (${e.message}), beru výchozí z kódu`);
    return VYCHOZI_OBSAH;
  }
}

const obsah = await nactiObsah();
const doba = souhrnDoby(obsah.oteviraciDoba);
const absolutni = (u) => (u.startsWith('/') ? URL_WEBU + u : u);
const doJson = (x) => JSON.stringify(x).replace(/</g, '\\u003c');
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const sablona = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const html = sablona
  .replace('<!--app-->', render(obsah))
  .replace('__LD_JSON__', doJson(jsonLd(obsah, URL_WEBU)))
  .replace('__OBSAH__', doJson(obsah))
  .replaceAll('__URL__', URL_WEBU)
  .replaceAll('__OG_IMAGE__', attr(absolutni(obsah.heroFoto)))
  .replaceAll('__DOBA__', attr(doba));
if (/__[A-Z_]+__/.test(html)) throw new Error('V index.html zůstala nenahrazená značka');
fs.writeFileSync(path.join(dist, 'index.html'), html);

const dnes = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${URL_WEBU}/</loc><lastmod>${dnes}</lastmod></url>\n</urlset>\n`
);

fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${URL_WEBU}/sitemap.xml\n`);

const radkyDoby = seskupitDoby(obsah.oteviraciDoba).map((d) => `- ${d.day}: ${d.hours}`).join('\n');
fs.writeFileSync(
  path.join(dist, 'llms.txt'),
  `# Kurdský kebab Olomouc (Kebab House)

> Kebab u hlavního nádraží v Olomouci. Kebab v chlebu, dürüm, talíř a boxy, na místě i s sebou, rozvoz přes Wolt, Foodoru a Bolt Food.

- Adresa: ${ADRESA.ulice}, ${ADRESA.psc} ${ADRESA.mesto} (Hodolany, pár kroků od hlavního nádraží)
- Telefon: +420 775 228 697
- Mapa: ${ADRESA.mapa}
- Web: ${URL_WEBU}/

## Otevírací doba
${radkyDoby}

## Rozvoz
${ROZVOZ.map((u) => `- ${u}`).join('\n')}
`
);
console.log(`prerender: hotovo (${URL_WEBU}, ${doba})`);
