// Jednoduchý admin bez databáze: obsah webu a fotky jsou v Netlify Blobs (zdarma, součást Netlify),
// přihlášení jedním heslem. Uložení se na webu projeví hned, bez nového nasazení.
//
//   GET  /api/obsah        aktuální obsah (204, když majitel ještě nic neuložil → web použije výchozí)
//   POST /api/obsah        uložit obsah (heslo)
//   POST /api/prihlasit    ověřit heslo
//   POST /api/heslo        změnit heslo (heslo)
//   POST /api/foto         nahrát fotku (heslo), vrací { url }
//   GET  /api/foto/:id     fotka
import { getStore } from '@netlify/blobs';
import { purgeCache, type Config, type Context } from '@netlify/functions';

// PBKDF2 otisk výchozího hesla. Samotné heslo v repu není (Jakub ho má v Klíčence: „Kebab admin“).
// Po změně hesla v adminu platí nové (uložené v Blobs) a tohle se už nepoužije.
const VYCHOZI_OTISK =
  'pbkdf2-sha256$310000$yVboBQ7darhDWVW3YlHYpw==$JdVeT/9sp4OXvluyEm9eunZiC9XKil1RctwnKVxm09o=';

const KATEGORIE = ['kebab', 'burger', 'box', 'sides', 'drinks'];
const STITKY = ['Novinka', 'Pálivé', 'Best Seller'];
const DNY = ['po', 'ut', 'st', 'ct', 'pa', 'so', 'ne'];
const MAX_FOTO = 4 * 1024 * 1024;

const json = (data: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
  });
const chyba = (zprava: string, status = 400) => json({ chyba: zprava }, status);

const b64 = (b: ArrayBuffer | Uint8Array) => Buffer.from(b instanceof Uint8Array ? b : new Uint8Array(b)).toString('base64');

async function otisk(heslo: string, sul: Uint8Array, iterace: number) {
  const klic = await crypto.subtle.importKey('raw', new TextEncoder().encode(heslo), 'PBKDF2', false, ['deriveBits']);
  const bity = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: sul, iterations: iterace }, klic, 256);
  return b64(bity);
}

async function vytvorOtisk(heslo: string) {
  const sul = crypto.getRandomValues(new Uint8Array(16));
  return `pbkdf2-sha256$310000$${b64(sul)}$${await otisk(heslo, sul, 310000)}`;
}

async function sedi(heslo: string, ulozeny: string) {
  const [alg, iter, sul, hash] = ulozeny.split('$');
  if (alg !== 'pbkdf2-sha256') return false;
  const spocitany = await otisk(heslo, new Uint8Array(Buffer.from(sul, 'base64')), Number(iter));
  // porovnání v konstantním čase
  const a = Buffer.from(spocitany), b = Buffer.from(hash);
  if (a.length !== b.length) return false;
  let rozdil = 0;
  for (let i = 0; i < a.length; i++) rozdil |= a[i] ^ b[i];
  return rozdil === 0;
}

const nastaveni = () => getStore({ name: 'nastaveni', consistency: 'strong' });

async function prihlasen(req: Request) {
  const hlavicka = req.headers.get('x-admin-heslo');
  if (!hlavicka) return false;
  const heslo = Buffer.from(hlavicka, 'base64').toString('utf8');
  const ulozeny = (await nastaveni().get('heslo', { type: 'text' })) || process.env.ADMIN_HESLO_OTISK || VYCHOZI_OTISK;
  const ok = await sedi(heslo, ulozeny);
  if (!ok) await new Promise((r) => setTimeout(r, 1000)); // brzda proti zkoušení hesel
  return ok;
}

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const cas = (v: unknown) => (typeof v === 'string' && /^([01]\d|2[0-4]):[0-5]\d$/.test(v) ? v : null);
const obrazek = (v: unknown) => {
  const s = text(v, 1000);
  return /^https:\/\/\S+$/.test(s) || /^\/api\/foto\/[a-z0-9-]+$/.test(s) ? s : '';
};

/** Zkontroluje a očistí obsah z adminu. Vrací chybu jako text, ať ji majitel pochopí. */
function zkontroluj(o: any): { obsah?: any; chyba?: string } {
  if (!o || typeof o !== 'object') return { chyba: 'Chybí obsah.' };
  if (!Array.isArray(o.menu) || o.menu.length > 200) return { chyba: 'Menu je poškozené.' };
  const menu = [];
  for (const [i, p] of o.menu.entries()) {
    const nazev = text(p?.name, 80);
    if (!nazev) return { chyba: `Položka č. ${i + 1} nemá název.` };
    const cena = Number(p?.price);
    if (!Number.isFinite(cena) || cena < 0 || cena > 100000) return { chyba: `„${nazev}“ má divnou cenu.` };
    menu.push({
      id: text(p?.id, 40) || `p${Date.now().toString(36)}${i}`,
      name: nazev,
      description: text(p?.description, 300),
      price: Math.round(cena),
      category: KATEGORIE.includes(p?.category) ? p.category : 'kebab',
      image: obrazek(p?.image),
      ...(Array.isArray(p?.tags) && p.tags.some((t: string) => STITKY.includes(t))
        ? { tags: p.tags.filter((t: string) => STITKY.includes(t)) }
        : {}),
    });
  }
  if (!Array.isArray(o.oteviraciDoba) || o.oteviraciDoba.length !== 7) return { chyba: 'Otevírací doba je poškozená.' };
  const oteviraciDoba = [];
  for (const [i, d] of o.oteviraciDoba.entries()) {
    const od = cas(d?.od), doo = cas(d?.do);
    const zavreno = Boolean(d?.zavreno);
    if (!zavreno && (!od || !doo)) return { chyba: `Otevírací doba: zkontrolujte časy u ${i + 1}. dne (formát 9:00).` };
    oteviraciDoba.push({ den: DNY[i], zavreno, od: od || '09:00', do: doo || '24:00' });
  }
  const galerie = Array.isArray(o.galerie) ? o.galerie.map(obrazek).filter(Boolean).slice(0, 24) : [];
  return {
    obsah: {
      verze: 1,
      upraveno: new Date().toISOString(),
      menu,
      oteviraciDoba,
      heroFoto: obrazek(o.heroFoto) || galerie[0] || '',
      galerie,
    },
  };
}

export default async (req: Request, context: Context) => {
  const cesta = new URL(req.url).pathname.replace(/\/$/, '');
  const obsahStore = getStore({ name: 'obsah', consistency: 'strong' });
  const fotky = getStore({ name: 'fotky', consistency: 'strong' });

  try {
    // --- čtení (veřejné) ---
    if (req.method === 'GET' && cesta === '/api/obsah') {
      const data = await obsahStore.get('obsah', { type: 'text' });
      const cache = {
        'cache-control': 'public, max-age=0, must-revalidate',
        'netlify-cdn-cache-control': 'public, durable, s-maxage=300, stale-while-revalidate=60',
        'netlify-cache-tag': 'obsah',
      };
      if (!data) return new Response(null, { status: 204, headers: cache });
      return new Response(data, { headers: { 'content-type': 'application/json; charset=utf-8', ...cache } });
    }
    if (req.method === 'GET' && cesta.startsWith('/api/foto/')) {
      const id = context.params?.id || cesta.split('/').pop()!;
      const vysledek = await fotky.getWithMetadata(id, { type: 'arrayBuffer' });
      if (!vysledek) return new Response('Fotka nenalezena', { status: 404 });
      return new Response(vysledek.data, {
        headers: {
          'content-type': String(vysledek.metadata?.typ || 'image/jpeg'),
          'cache-control': 'public, max-age=31536000, immutable',
          'netlify-cdn-cache-control': 'public, durable, max-age=31536000, immutable',
        },
      });
    }

    if (req.method !== 'POST') return chyba('Nepodporovaná akce.', 405);
    if (!(await prihlasen(req))) return chyba('Špatné heslo.', 401);

    // --- zápis (jen s heslem) ---
    if (cesta === '/api/prihlasit') return json({ ok: true });

    if (cesta === '/api/obsah') {
      const { obsah, chyba: c } = zkontroluj(await req.json().catch(() => null));
      if (c) return chyba(c);
      await obsahStore.set('obsah', JSON.stringify(obsah));
      try {
        await purgeCache({ tags: ['obsah'] });
      } catch (e) {
        console.log('purgeCache selhal, web se obnoví do 5 minut', e);
      }
      return json({ ok: true, upraveno: obsah.upraveno });
    }

    if (cesta === '/api/heslo') {
      const telo = await req.json().catch(() => null);
      const nove = typeof telo?.nove === 'string' ? telo.nove : '';
      if (nove.length < 8) return chyba('Nové heslo musí mít aspoň 8 znaků.');
      await nastaveni().set('heslo', await vytvorOtisk(nove));
      return json({ ok: true });
    }

    if (cesta === '/api/foto') {
      const typ = req.headers.get('content-type') || '';
      if (!/^image\/(jpeg|png|webp)$/.test(typ)) return chyba('Fotka musí být JPG, PNG nebo WebP.');
      const data = await req.arrayBuffer();
      if (data.byteLength === 0 || data.byteLength > MAX_FOTO) return chyba('Fotka je moc velká (max 4 MB).');
      const id = `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}`;
      await fotky.set(id, data, { metadata: { typ } });
      return json({ url: `/api/foto/${id}` });
    }

    return chyba('Neznámá adresa.', 404);
  } catch (e) {
    console.error(e);
    return chyba('Něco se pokazilo na serveru. Zkuste to prosím znovu.', 500);
  }
};

export const config: Config = {
  path: ['/api/obsah', '/api/prihlasit', '/api/heslo', '/api/foto', '/api/foto/:id'],
};
