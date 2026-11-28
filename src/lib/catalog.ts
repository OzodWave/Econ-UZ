/** Small product catalogue that is safe to use in client components. */
import raw from "@/data/catalog.json";

export interface CatalogProduct {
  slug: string;
  name: string;
  unit: string;
  group: string;
  price: number;
  m1: number;
}
export interface CatalogGroup {
  slug: string;
  name: string;
  count: number;
}

const data = raw as { period: string; groups: CatalogGroup[]; products: CatalogProduct[] };

export const catalogPeriod = data.period;
export const catalogGroups = data.groups;
export const catalogProducts = data.products;

export const GROUP_COLOR: Record<string, string> = {
  "don-va-un": "#B07D2B",
  "gosht-va-baliq": "#9E3B2C",
  "sut-tuxum-yog": "#5F7F99",
  sabzavotlar: "#4F7A3A",
  mevalar: "#C2573A",
  "dukkakli-va-shakar": "#7A5C8A",
  yem: "#7C7466",
};
