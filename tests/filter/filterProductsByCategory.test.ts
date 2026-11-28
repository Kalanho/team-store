import { describe, it, expect } from 'vitest';
import productsData from '../../src/data/products.json';
import type { Product } from '../../src/types/product';
import { filterProductsByCategory } from '../../src/core/filter/filterProductsByCategory';

describe('filterProductsByCategory', () => {
  const products: Product[] = productsData;

  it('Не мутирует исходный массив', () => {
    const productsCopy = products.slice();
    filterProductsByCategory('all', products);

    expect(products).toEqual(productsCopy);
  });

  it('Возвращает новый массив', () => {
    const filteredProducts = filterProductsByCategory('all', products);
    expect(filteredProducts).not.toBe(products);
  });

  it('Возвращает товары нужной категории', () => {
    const allProductIds = products.map(({ id }) => id);
    const bagsIds = products.filter(({ category }) => category === 'bags').map(({ id }) => id);

    const productsFilteredByAll = filterProductsByCategory('all', products);
    const productsFilteredByBags = filterProductsByCategory('bags', products);

    expect(productsFilteredByAll.map(({ id }) => id)).toEqual(allProductIds);
    expect(productsFilteredByBags.map(({ id }) => id)).toEqual(bagsIds);
  });

  it('Возвращает товары нужной категории без учёта регистра категории', () => {
    const allProductIds = products.map(({ id }) => id);
    const bagsIds = products.filter(({ category }) => category === 'bags').map(({ id }) => id);

    const productsFilteredByAll = filterProductsByCategory('ALl' as never, products);
    const productsFilteredByBags = filterProductsByCategory('BaGs' as never, products);

    expect(productsFilteredByAll.map(({ id }) => id)).toEqual(allProductIds);
    expect(productsFilteredByBags.map(({ id }) => id)).toEqual(bagsIds);
  });
});
