import { describe, expect, it } from 'vitest';
import productsData from '../../src/data/products.json';
import type { Product } from '../../src/types/product';
import { sortProductsByPriceDirection } from '../../src/core/filter/sortProductsByPriceDirection';

describe('sortProductsByPriceDirection', () => {
  const products: Product[] = productsData;

  it('Не мутирует исходный массив', () => {
    const productsCopy = products.slice();
    sortProductsByPriceDirection('maxToMin', products);

    expect(products).toEqual(productsCopy);
  });

  it('Возвращает новый массив', () => {
    const filteredProducts = sortProductsByPriceDirection('maxToMin', products);
    expect(filteredProducts).not.toBe(products);
  });

  it('Корректно сортирует от минимальной цены к максимальной', () => {
    const minToMaxProducts = products.toSorted((product1, product2) => product1.price - product2.price);
    const filteredProducts = sortProductsByPriceDirection('minToMax', products);

    expect(filteredProducts).toEqual(minToMaxProducts);
  });

  it('Корректно сортирует от максимальной цены к минимальной', () => {
    const minToMaxProducts = products.toSorted((product1, product2) => product2.price - product1.price);
    const filteredProducts = sortProductsByPriceDirection('maxToMin', products);

    expect(filteredProducts).toEqual(minToMaxProducts);
  });
});
