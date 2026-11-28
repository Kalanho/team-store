import type { Product } from '../../types/product';

export type PriceRange = {
  minPrice?: number;
  maxPrice?: number;
};

export const filterProductsByPrice = (range: PriceRange, products: Product[]): Product[] => {
  const { minPrice = 0, maxPrice = Infinity } = range;

  if (minPrice > maxPrice) {
    throw new RangeError(`Минимальная цена: ${minPrice}, не может быть больше максимальной: ${maxPrice}`);
  }

  return products.filter(({ price }) => price >= minPrice && price <= maxPrice);
};
