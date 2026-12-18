// Úpravy webu pro majitele: menu a ceny, otevírací doba, fotky, heslo. Funguje i z mobilu.
import React, { useEffect, useMemo, useState } from 'react';
import ReactDOM from 'react-dom/client';
import '../index.css';
import { DNY, KATEGORIE, Obsah, VYCHOZI_OBSAH, hezkyCas } from '../obsah';
import { MenuItem } from '../types';

const KLIC = 'kebab-admin-heslo';
const zakoduj = (h: string) => btoa(unescape(encodeURIComponent(h)));

async function api(cesta: string, heslo: string, init: RequestInit = {}) {
  const r = await fetch(cesta, {
    ...init,
    headers: { ...(init.headers || {}), 'x-admin-heslo': zakoduj(heslo) },
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.chyba || `Chyba ${r.status}`);
  return data;
}

/** Zmenší fotku v telefonu na max 1600 px, ať se nahrává rychle a web je rychlý. */
async function zmensi(soubor: File): Promise<Blob> {
  const bitmapa = await createImageBitmap(soubor);
  const pomer = Math.min(1, 1600 / Math.max(bitmapa.width, bitmapa.height));
  const platno = document.createElement('canvas');
  platno.width = Math.round(bitmapa.width * pomer);
  platno.height = Math.round(bitmapa.height * pomer);
  platno.getContext('2d')!.drawImage(bitmapa, 0, 0, platno.width, platno.height);
  return new Promise((ok, chyba) =>
    platno.toBlob((b) => (b ? ok(b) : chyba(new Error('Fotku se nepodařilo zpracovat.'))), 'image/jpeg', 0.85)
  );
}

const pole =
  'w-full bg-brand-darker border border-gray-700 rounded-xl px-3 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-brand-orange';
const tlacitko = 'rounded-xl px-4 py-2.5 font-bold transition-colors disabled:opacity-50';
const male = 'rounded-lg px-3 py-1.5 text-sm font-bold bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors';

function Prihlaseni({ onOk }: { onOk: (h: string) => void }) {
  const [heslo, setHeslo] = useState('');
  const [chyba, setChyba] = useState('');
  const [ceka, setCeka] = useState(false);
  const odeslat = async (e: React.FormEvent) => {
    e.preventDefault();
    setCeka(true);
    setChyba('');
    try {
      await api('/api/prihlasit', heslo, { method: 'POST' });
      localStorage.setItem(KLIC, heslo);
      onOk(heslo);
    } catch (err: any) {
      setChyba(err.message);
    } finally {
      setCeka(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={odeslat} className="bg-brand-surface p-6 md:p-8 rounded-3xl border border-gray-800 w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-heading font-bold text-white">Úpravy webu</h1>
        <p className="text-gray-400 text-sm">Menu, ceny, otevírací doba a fotky.</p>
        <label className="block">
          <span className="text-sm text-gray-400">Heslo</span>
          <input type="password" autoComplete="current-password" className={pole + ' mt-1'} value={heslo} onChange={(e) => setHeslo(e.target.value)} autoFocus />
        </label>
        {chyba && <p className="text-brand-red text-sm">{chyba}</p>}
        <button disabled={ceka || !heslo} className={tlacitko + ' w-full bg-brand-orange hover:bg-orange-600 text-white'}>
          {ceka ? 'Ověřuji…' : 'Přihlásit'}
        </button>
      </form>
    </div>
  );
}

function NahratFotku({ heslo, onUrl, text = 'Nahrát fotku', vice = false }: { heslo: string; onUrl: (u: string) => void; text?: string; vice?: boolean }) {
  const [stav, setStav] = useState('');
  const vybrano = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const soubory: File[] = Array.from(e.target.files || []);
    e.target.value = '';
    for (const [i, s] of soubory.entries()) {
      try {
        setStav(soubory.length > 1 ? `Nahrávám ${i + 1}/${soubory.length}…` : 'Nahrávám…');
        const blob = await zmensi(s);
        const { url } = await api('/api/foto', heslo, { method: 'POST', headers: { 'content-type': 'image/jpeg' }, body: blob });
        onUrl(url);
      } catch (err: any) {
        alert(err.message);
      }
    }
    setStav('');
  };
  return (
    <label className={male + ' cursor-pointer inline-block'}>
      {stav || text}
      <input type="file" accept="image/*" multiple={vice} className="hidden" onChange={vybrano} />
    </label>
  );
}

function Menu({ obsah, zmen, heslo }: { obsah: Obsah; zmen: (o: Obsah) => void; heslo: string }) {
  const nastav = (i: number, zmena: Partial<MenuItem>) => {
    const menu = obsah.menu.slice();
    menu[i] = { ...menu[i], ...zmena };
    zmen({ ...obsah, menu });
  };
  const posun = (i: number, o: number) => {
    const j = i + o;
    if (j < 0 || j >= obsah.menu.length) return;
    const menu = obsah.menu.slice();
    [menu[i], menu[j]] = [menu[j], menu[i]];
    zmen({ ...obsah, menu });
  };
  const smaz = (i: number) => {
    if (!confirm(`Smazat „${obsah.menu[i].name || 'položku'}“ z menu?`)) return;
    zmen({ ...obsah, menu: obsah.menu.filter((_, x) => x !== i) });
  };
  const pridej = () => {
    zmen({
      ...obsah,
      menu: [...obsah.menu, { id: `p${Date.now().toString(36)}`, name: '', description: '', price: 0, category: 'kebab', image: '' }],
    });
    setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 50);
  };
  return (
    <div className="space-y-3">
      {obsah.menu.map((p, i) => (
        <div key={p.id} className="bg-brand-surface border border-gray-800 rounded-2xl p-3 md:p-4 flex gap-3">
          <div className="w-20 md:w-28 shrink-0 space-y-2">
            <div className="aspect-square rounded-xl overflow-hidden bg-brand-darker border border-gray-800">
              {p.image ? <img src={p.image} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-xs text-gray-600">bez fotky</div>}
            </div>
            <NahratFotku heslo={heslo} text="Fotka" onUrl={(url) => nastav(i, { image: url })} />
          </div>
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex gap-2">
              <input className={pole} placeholder="Název jídla" value={p.name} onChange={(e) => nastav(i, { name: e.target.value })} />
              <div className="relative w-28 shrink-0">
                <input className={pole + ' pr-9 text-right'} inputMode="numeric" value={p.price || ''} placeholder="0" onChange={(e) => nastav(i, { price: Number(e.target.value.replace(/\D/g, '')) || 0 })} />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">Kč</span>
              </div>
            </div>
            <textarea className={pole + ' text-sm'} rows={2} placeholder="Popis (co v tom je)" value={p.description} onChange={(e) => nastav(i, { description: e.target.value })} />
            <div className="flex flex-wrap items-center gap-2">
              <select className={pole + ' w-auto py-1.5 text-sm'} value={p.category} onChange={(e) => nastav(i, { category: e.target.value as MenuItem['category'] })}>
                {KATEGORIE.map((k) => (
                  <option key={k.id} value={k.id}>{k.label}</option>
                ))}
              </select>
              <label className="flex items-center gap-1.5 text-sm text-gray-300">
                <input type="checkbox" className="accent-brand-orange w-4 h-4" checked={!!p.tags?.includes('Pálivé')} onChange={(e) => nastav(i, { tags: e.target.checked ? ['Pálivé'] : [] })} />
                Pálivé
              </label>
              <span className="flex-1" />
              <button type="button" className={male} onClick={() => posun(i, -1)} aria-label="Posunout výš">↑</button>
              <button type="button" className={male} onClick={() => posun(i, 1)} aria-label="Posunout níž">↓</button>
              <button type="button" className={male + ' text-brand-red'} onClick={() => smaz(i)}>Smazat</button>
            </div>
          </div>
        </div>
      ))}
      <button type="button" onClick={pridej} className={tlacitko + ' w-full border border-dashed border-gray-700 text-gray-300 hover:border-brand-orange hover:text-white'}>
        + Přidat jídlo
      </button>
    </div>
  );
}

function Doba({ obsah, zmen }: { obsah: Obsah; zmen: (o: Obsah) => void }) {
  const nastav = (i: number, zmena: Partial<Obsah['oteviraciDoba'][number]>) => {
    const d = obsah.oteviraciDoba.slice();
    d[i] = { ...d[i], ...zmena };
    zmen({ ...obsah, oteviraciDoba: d });
  };
  // "9" → "09:00", "9:30" → "09:30", "24" → "24:00"
  const normalizuj = (v: string) => {
    const m = v.trim().match(/^(\d{1,2})(?::?(\d{2}))?$/);
    if (!m) return v;
    return `${m[1].padStart(2, '0')}:${m[2] || '00'}`;
  };
  return (
    <div className="bg-brand-surface border border-gray-800 rounded-2xl p-3 md:p-5 space-y-2">
      {obsah.oteviraciDoba.map((d, i) => (
        <div key={d.den} className="flex items-center gap-2">
          <span className="w-20 shrink-0 text-gray-300">{DNY[i].nazev}</span>
          {d.zavreno ? (
            <span className="flex-1 text-gray-500">zavřeno</span>
          ) : (
            <div className="flex-1 flex items-center gap-1.5">
              <input className={pole + ' text-center'} value={hezkyCas(d.od)} onChange={(e) => nastav(i, { od: e.target.value })} onBlur={(e) => nastav(i, { od: normalizuj(e.target.value) })} />
              <span className="text-gray-500">–</span>
              <input className={pole + ' text-center'} value={hezkyCas(d.do)} onChange={(e) => nastav(i, { do: e.target.value })} onBlur={(e) => nastav(i, { do: normalizuj(e.target.value) })} />
            </div>
          )}
          <label className="flex items-center gap-1.5 text-sm text-gray-400 shrink-0">
            <input type="checkbox" className="accent-brand-orange w-4 h-4" checked={d.zavreno} onChange={(e) => nastav(i, { zavreno: e.target.checked })} />
            Zavřeno
          </label>
        </div>
      ))}
      <p className="text-xs text-gray-500 pt-2">Půlnoc pište jako 24:00.</p>
    </div>
  );
}

function Fotky({ obsah, zmen, heslo }: { obsah: Obsah; zmen: (o: Obsah) => void; heslo: string }) {
  const posun = (i: number, o: number) => {
    const j = i + o;
    if (j < 0 || j >= obsah.galerie.length) return;
    const g = obsah.galerie.slice();
    [g[i], g[j]] = [g[j], g[i]];
    zmen({ ...obsah, galerie: g });
  };
  return (
    <div className="space-y-6">
      <div className="bg-brand-surface border border-gray-800 rounded-2xl p-3 md:p-5 space-y-3">
        <h3 className="font-heading font-bold text-white">Hlavní fotka nahoře na webu</h3>
        {obsah.heroFoto && <img src={obsah.heroFoto} alt="" className="w-full max-w-sm rounded-2xl border border-gray-800" />}
        <NahratFotku heslo={heslo} text="Vyměnit hlavní fotku" onUrl={(url) => zmen({ ...obsah, heroFoto: url })} />
      </div>
      <div className="bg-brand-surface border border-gray-800 rounded-2xl p-3 md:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading font-bold text-white">Galerie</h3>
          <NahratFotkuDoGalerie obsah={obsah} zmen={zmen} heslo={heslo} />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {obsah.galerie.map((src, i) => (
            <div key={src + i} className="space-y-1.5">
              <img src={src} alt="" className="w-full aspect-square object-cover rounded-xl border border-gray-800" />
              <div className="flex gap-1.5">
                <button type="button" className={male} onClick={() => posun(i, -1)} aria-label="Dopředu">←</button>
                <button type="button" className={male} onClick={() => posun(i, 1)} aria-label="Dozadu">→</button>
                <button type="button" className={male + ' text-brand-red flex-1'} onClick={() => confirm('Odebrat fotku z galerie?') && zmen({ ...obsah, galerie: obsah.galerie.filter((_, x) => x !== i) })}>
                  Odebrat
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Víc fotek najednou: každou přidá na konec galerie (stav čte přes ref, ať se při nahrávání neztratí).
function NahratFotkuDoGalerie({ obsah, zmen, heslo }: { obsah: Obsah; zmen: (o: Obsah) => void; heslo: string }) {
  const ref = React.useRef(obsah);
  ref.current = obsah;
  return (
    <NahratFotku
      heslo={heslo}
      vice
      text="+ Přidat fotky"
      onUrl={(url) => {
        ref.current = { ...ref.current, galerie: [...ref.current.galerie, url] };
        zmen(ref.current);
      }}
    />
  );
}

function Heslo({ heslo, onZmena }: { heslo: string; onZmena: (h: string) => void }) {
  const [nove, setNove] = useState('');
  const [znovu, setZnovu] = useState('');
  const [stav, setStav] = useState('');
  const ulozit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (nove !== znovu) return setStav('Hesla se neshodují.');
    try {
      await api('/api/heslo', heslo, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ nove }) });
      localStorage.setItem(KLIC, nove);
      onZmena(nove);
      setNove('');
      setZnovu('');
      setStav('Heslo změněno. Příště se přihlaste novým heslem.');
    } catch (err: any) {
      setStav(err.message);
    }
  };
  return (
    <form onSubmit={ulozit} className="bg-brand-surface border border-gray-800 rounded-2xl p-3 md:p-5 space-y-3 max-w-sm">
      <input type="password" autoComplete="new-password" className={pole} placeholder="Nové heslo (aspoň 8 znaků)" value={nove} onChange={(e) => setNove(e.target.value)} />
      <input type="password" autoComplete="new-password" className={pole} placeholder="Nové heslo ještě jednou" value={znovu} onChange={(e) => setZnovu(e.target.value)} />
      {stav && <p className="text-sm text-gray-300">{stav}</p>}
      <button disabled={nove.length < 8} className={tlacitko + ' bg-brand-orange hover:bg-orange-600 text-white'}>Změnit heslo</button>
    </form>
  );
}

type Karta = 'menu' | 'doba' | 'fotky' | 'heslo';
const KARTY: { id: Karta; nazev: string }[] = [
  { id: 'menu', nazev: 'Menu a ceny' },
  { id: 'doba', nazev: 'Otevírací doba' },
  { id: 'fotky', nazev: 'Fotky' },
  { id: 'heslo', nazev: 'Heslo' },
];

function Admin() {
  const [heslo, setHeslo] = useState<string | null>(() => localStorage.getItem(KLIC));
  const [puvodni, setPuvodni] = useState<Obsah | null>(null);
  const [obsah, setObsah] = useState<Obsah | null>(null);
  const [karta, setKarta] = useState<Karta>('menu');
  const [stav, setStav] = useState('');
  const [uklada, setUklada] = useState(false);

  useEffect(() => {
    if (!heslo) return;
    fetch(`/api/obsah?cerstve=${Date.now()}`)
      .then((r) => (r.status === 200 ? r.json() : VYCHOZI_OBSAH))
      .catch(() => VYCHOZI_OBSAH)
      .then((o: Obsah) => {
        setPuvodni(o);
        setObsah(o);
      });
  }, [heslo]);

  const zmeneno = useMemo(() => !!obsah && JSON.stringify(obsah) !== JSON.stringify(puvodni), [obsah, puvodni]);
  useEffect(() => {
    const varuj = (e: BeforeUnloadEvent) => {
      if (zmeneno) e.preventDefault();
    };
    window.addEventListener('beforeunload', varuj);
    return () => window.removeEventListener('beforeunload', varuj);
  }, [zmeneno]);

  if (!heslo) return <Prihlaseni onOk={setHeslo} />;
  if (!obsah) return <div className="min-h-screen flex items-center justify-center text-gray-400">Načítám…</div>;

  const ulozit = async () => {
    setUklada(true);
    setStav('');
    try {
      const { upraveno } = await api('/api/obsah', heslo, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(obsah) });
      const ulozeny = { ...obsah, upraveno };
      setPuvodni(ulozeny);
      setObsah(ulozeny);
      setStav('Uloženo. Na webu je to hned.');
    } catch (err: any) {
      if (/heslo/i.test(err.message)) {
        localStorage.removeItem(KLIC);
        setHeslo(null);
      }
      setStav(err.message);
    } finally {
      setUklada(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-3 md:px-6 pt-5 pb-32">
      <header className="flex items-center justify-between gap-3 mb-5">
        <h1 className="text-xl md:text-2xl font-heading font-bold text-white">Úpravy webu</h1>
        <div className="flex gap-2">
          <a href="/" target="_blank" rel="noopener" className={male}>Zobrazit web</a>
          <button type="button" className={male} onClick={() => { localStorage.removeItem(KLIC); setHeslo(null); }}>Odhlásit</button>
        </div>
      </header>
      <nav className="flex gap-1.5 overflow-x-auto no-scrollbar mb-5">
        {KARTY.map((k) => (
          <button
            key={k.id}
            type="button"
            onClick={() => setKarta(k.id)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-bold border transition-colors ${karta === k.id ? 'bg-white text-brand-darker border-white' : 'text-gray-400 border-gray-700 hover:text-white'}`}
          >
            {k.nazev}
          </button>
        ))}
      </nav>

      {karta === 'menu' && <Menu obsah={obsah} zmen={setObsah} heslo={heslo} />}
      {karta === 'doba' && <Doba obsah={obsah} zmen={setObsah} />}
      {karta === 'fotky' && <Fotky obsah={obsah} zmen={setObsah} heslo={heslo} />}
      {karta === 'heslo' && <Heslo heslo={heslo} onZmena={setHeslo} />}

      {karta !== 'heslo' && (
        <div className="fixed bottom-0 inset-x-0 bg-brand-darker/95 border-t border-gray-800 p-3">
          <div className="max-w-3xl mx-auto flex items-center gap-3">
            <p className="flex-1 text-sm text-gray-400">{stav || (zmeneno ? 'Máte neuložené změny.' : 'Vše uloženo.')}</p>
            {zmeneno && (
              <button type="button" className={male} onClick={() => { setObsah(puvodni); setStav(''); }}>Zahodit</button>
            )}
            <button type="button" disabled={!zmeneno || uklada} onClick={ulozit} className={tlacitko + ' bg-brand-orange hover:bg-orange-600 text-white'}>
              {uklada ? 'Ukládám…' : 'Uložit změny'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('admin')!).render(<Admin />);
