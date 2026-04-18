import { Flame, Clock, Truck, Leaf, Wifi, CreditCard, Star } from 'lucide-react';
import { Feature, MenuItem, Review, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Menu', href: '#menu' },
  { name: 'O nás', href: '#about' },
  { name: 'Galerie', href: '#gallery' },
  { name: 'Recenze', href: '#reviews' },
  { name: 'Kontakt', href: '#contact' },
];

export const FEATURES: Feature[] = [
  {
    id: '1',
    icon: Leaf,
    title: 'Čerstvé suroviny',
    description: 'Používáme pouze čerstvou zeleninu a kvalitní maso od lokálních dodavatelů.',
  },
  {
    id: '2',
    icon: Flame,
    title: 'Grilované maso',
    description: 'Autentická chuť díky tradiční metodě grilování na vertikálním rožni.',
  },
  {
    id: '3',
    icon: Clock,
    title: 'Rychlá příprava',
    description: 'Váš oběd nebo večeři připravíme bleskově, abyste nečekali.',
  },
  {
    id: '4',
    icon: Truck,
    title: 'Rozvoz po Olomouci',
    description: 'Doručíme vám jídlo až ke dveřím, horké a chutné.',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'k1',
    name: 'Döner Kebab v chlebu',
    description: 'Tradiční turecký chléb, maso dle výběru, čerstvá zelenina, omáčka.',
    price: 139,
    category: 'kebab',
    image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=800&auto=format&fit=crop',
    tags: ['Best Seller'],
  },
  {
    id: 'k2',
    name: 'Dürüm Kebab',
    description: 'Rolovaný kebab v tortille, maso, salát, cibule, omáčka.',
    price: 149,
    category: 'kebab',
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'k3',
    name: 'Kebab Talíř',
    description: 'Velká porce masa na talíři, hranolky nebo rýže, salát, omáčka.',
    price: 189,
    category: 'kebab',
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'b1',
    name: 'Big Boss Burger',
    description: 'Hovězí maso, sýr čedar, slanina, karamelizovaná cibulka, BBQ omáčka.',
    price: 179,
    category: 'burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
    tags: ['Novinka'],
  },
  {
    id: 'b2',
    name: 'Jalapeño Burger',
    description: 'Šťavnaté maso, jalapeños, pikantní dresink, salát.',
    price: 169,
    category: 'burger',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=800&auto=format&fit=crop',
    tags: ['Pálivé'],
  },
  {
    id: 'box1',
    name: 'Kebab Box',
    description: 'Maso a hranolky v krabičce, ideální na cestu.',
    price: 119,
    category: 'box',
    image: 'https://images.unsplash.com/photo-1619894991209-9f9394627ec7?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 's1',
    name: 'Hranolky',
    description: 'Zlatavé a křupavé.',
    price: 49,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 's2',
    name: 'Cibulové kroužky',
    description: '6ks smažených kroužků.',
    price: 59,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'd1',
    name: 'Ayran',
    description: 'Tradiční jogurtový nápoj.',
    price: 35,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'd2',
    name: 'Cola / Fanta / Sprite',
    description: '0.5l láhev.',
    price: 45,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'syy TS',
    rating: 5,
    text: 'Po dlouhé době jsem našel chuť, kterou jsem hledal. Maso chutná skvěle. Všem to rozhodně doporučuji. Personál byl velmi milý a určitě se sem znovu vrátím. 👏 😋',
    date: 'Před měsícem'
  },
  {
    id: 'r2',
    name: 'Matěj Kos (Matejcho)',
    rating: 4,
    text: 'Velmi příjemné překvapení v podobě kurdského kebabu. Vzhledem k tomu, že mají otevřeno do půlnoci, je to večer na nádraží jediné místo, kde se dá něco teplého sníst. Oceňuju hlavně super maso a omáčky, které jsou chuťově jinde, než je běžné.',
    date: 'Před 11 měsíci'
  },
  {
    id: 'r3',
    name: 'Eliška Chrastinová',
    rating: 5,
    text: 'Skvělé místo na rychlé a chutné jídlo! Obsluha je vždy milá a usměvavá, což potěší. Velkým plusem je poloha hned u nádraží – ideální, když jste na cestách a chcete si dát něco dobrého. Jídlo je vždy čerstvé a velmi chutné.',
    date: 'Před 2 měsíci'
  },
  {
    id: 'r4',
    name: 'Karel Tomeček',
    rating: 5,
    text: 'Velmi chutný kuřecí kebab. Krásný nový interiér. Změna z "nádražního pajzlu" na pěknou restauraci. Otevírací doba, denně od 9:00 do 0:00.',
    date: 'Před rokem'
  }
];

export const OPENING_HOURS = [
  { day: 'Pondělí - Neděle', hours: '09:00 - 24:00' },
];
