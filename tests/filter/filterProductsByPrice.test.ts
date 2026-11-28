import { describe, expect, it } from 'vitest';
import productsData from '../../src/data/products.json';
import type { Product } from '../../src/types/product';
import { filterProductsByPrice } from '../../src/core/filter/filterProductsByPrice';

describe('filterProductsByPrice', () => {
  const products: Product[] = productsData;

  it('Не мутирует исходный массив', () => {
    const productsCopy = products.slice();
    filterProductsByPrice({}, products);

    expect(products).toEqual(productsCopy);
  });

  it('Возвращает новый массив', () => {
    const filteredProducts = filterProductsByPrice({}, products);
    expect(filteredProducts).not.toBe(products);
  });

  it('Выбрасывает ошибку, если минимальная цена больше максимальной', () => {
    expect(() => filterProductsByPrice({ minPrice: 10, maxPrice: 9 }, products)).toThrow(RangeError);
  });

  it('Корректно возвращает товары в диапазоне', () => {
    const { minPrice, maxPrice } = { minPrice: 9500, maxPrice: 14000 };
    const productsInPriceRange = products.filter(({ price }) => price >= minPrice && price <= maxPrice);

    const filteredProducts = filterProductsByPrice({ minPrice, maxPrice }, products);
    expect(filteredProducts).toEqual(productsInPriceRange);
  });

  it('Корректно возвращает товары в диапазоне без указания максимальной цены', () => {
    const minPrice = 9500;
    const productsInPriceRange = products.filter(({ price }) => price >= minPrice);

    const filteredProducts = filterProductsByPrice({ minPrice }, products);
    expect(filteredProducts).toEqual(productsInPriceRange);
  });

  it('Корректно возвращает товары в диапазоне без указания минимальной цены', () => {
    const maxPrice = 14000;
    const productsInPriceRange = products.filter(({ price }) => price <= maxPrice);

    const filteredProducts = filterProductsByPrice({ maxPrice }, products);
    expect(filteredProducts).toEqual(productsInPriceRange);
  });

  it('Возвращает пустой массив, если ничего не найдено', () => {
    const minPrice = 99999999;
    const filteredProducts = filterProductsByPrice({ minPrice }, products);

    expect(filteredProducts).toEqual([]);
  });
});
