import type { CatalogCategory } from './catalogCategories';

function normalize(value: string): string {
  return value.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function searchCatalog(categories: CatalogCategory[], query: string): CatalogCategory[] {
  const normalized = normalize(query);
  if (!normalized) return categories;

  const terms = normalized.split(' ');
  return categories.filter((category) => {
    const fields = normalize([
      category.title, category.desc, category.range, category.brand, ...category.bullets,
    ].join(' '));
    const words = fields.split(' ');
    return terms.every((term) => /^\d+$/.test(term)
      ? fields.match(/\d+/g)?.includes(term) // Dimensions can be attached to D/Ø.
      : words.some((word) => word.includes(term)));
  });
}
