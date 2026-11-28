import type { Product } from '../../types/product';

export type Directions = 'minToMax' | 'maxToMin';

export const sortProductsByPriceDirection = (direction: Directions, products: Product[]): Product[] => {
  if (direction === 'minToMax') {
    return products.toSorted((product1, product2) => product1.price - product2.price);
  }

  return products.toSorted((product1, product2) => product2.price - product1.price);
};
