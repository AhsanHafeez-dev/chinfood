import type { Bilingual } from "./site";

export type MenuItem = {
  name: Bilingual;
  description: Bilingual;
  price: string;
  /** Optional: mark as chef's choice / seasonal / vegetarian in a CMS. */
  badge?: string;
};

export type MenuCategory = {
  id: string;
  label: Bilingual;
  kicker: Bilingual;
  note: Bilingual;
  items: MenuItem[];
};

export type Menu = { categories: MenuCategory[] };
