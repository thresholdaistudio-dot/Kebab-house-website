import { LucideIcon } from "lucide-react";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'kebab' | 'burger' | 'box' | 'sides' | 'drinks';
  image: string;
  tags?: ('Novinka' | 'Pálivé' | 'Best Seller')[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  cover_image: string;
  author_id: string;
  created_at: string;
  published: boolean;
}

export interface Feature {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export interface NavLink {
  name: string;
  href: string;
}