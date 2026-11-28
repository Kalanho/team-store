import type { Product } from '../../types/product';

export const filterProductsByName = (query: string, products: Product[]): Product[] => {
  const formattedQuery = query.trim().toLowerCase();

  if (formattedQuery.length === 0) {
    return [];
  }

  return products.filter(({ name }) => name.toLowerCase().includes(formattedQuery));
};
