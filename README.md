# Web Kurdský kebab Olomouc (Kebab House)

https://kebabhouseolomouc.netlify.app (Netlify staví sám z větve `main`)

- **Web:** React + Vite + Tailwind (sestavený při buildu). `npm run build` web předvykreslí do HTML
  (`scripts/prerender.mjs`), přidá strukturovaná data schema.org Restaurant, `sitemap.xml`, `robots.txt` a `llms.txt`.
- **Admin pro majitele:** `/admin/` (menu, ceny, otevírací doba, fotky, heslo). Návod: `NAVOD-PRO-MAJITELE.md`.
- **Data:** Netlify Blobs přes funkci `netlify/functions/api.mts` (zdarma, žádná databáze). Uložení se na webu
  projeví hned, bez nového nasazení. Výchozí obsah je v `obsah.ts`.
- **Heslo adminu:** v repu je jen jeho otisk (`VYCHOZI_OTISK`). Samotné heslo má Jakub v Klíčence pod „Kebab admin“.
  Po změně v adminu platí nové. Jiné heslo bez adminu: proměnná `ADMIN_HESLO_OTISK` v Netlify.

Lokálně: `npm install`, pak `npx netlify dev` (web + funkce + Blobs).
