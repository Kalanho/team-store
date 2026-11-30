import type { Product } from '../types/product';
import { filterProductsByCategory, type Categories } from './filter/filterProductsByCategory';
import { filterProductsByPrice, type PriceRange } from './filter/filterProductsByPrice';
import { sortProductsByPriceDirection, type Directions } from './filter/sortProductsByPriceDirection';
import productsData from '../data/products.json';
import { filterProductsByName } from './filter/filterProductsByName';

export type filterOptions = {
  category?: Categories;
  name?: string;
  priceRange?: PriceRange;
  priceSortDirection?: Directions;
};

export const getFilteredProducts = (filterOptions: filterOptions, products: Product[] = productsData): Product[] => {
  const { category, name, priceRange, priceSortDirection } = filterOptions;
  let filteredProducts = products.slice();

  if (category !== undefined) {
    filteredProducts = filterProductsByCategory(category, filteredProducts);
  }
  if (name !== undefined) {
    filteredProducts = filterProductsByName(name, filteredProducts);
  }
  if (priceRange !== undefined) {
    filteredProducts = filterProductsByPrice(priceRange, filteredProducts);
  }
  if (priceSortDirection !== undefined) {
    filteredProducts = sortProductsByPriceDirection(priceSortDirection, filteredProducts);
  }

  return filteredProducts;
};
