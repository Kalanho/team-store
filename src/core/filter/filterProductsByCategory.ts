import type { Product } from '../../types/product';

export type Categories = 'all' | 'bags' | 'belts' | 'cardholders';

export const filterProductsByCategory = (categoryFilter: Categories, products: Product[]): Product[] => {
  const formattedCategory = categoryFilter.trim().toLowerCase();

  if (formattedCategory === 'all') {
    return products.slice();
  }

  return products.filter(({ category }) => category.toLowerCase() === formattedCategory);
};
