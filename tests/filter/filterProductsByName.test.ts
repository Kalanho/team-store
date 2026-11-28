import { describe, expect, it } from 'vitest';
import productsData from '../../src/data/products.json';
import type { Product } from '../../src/types/product';
import { filterProductsByName } from '../../src/core/filter/filterProductsByName';

describe('filterProductsByName', () => {
  const products: Product[] = productsData;

  it('Не мутирует исходный массив', () => {
    const productsCopy = products.slice();
    filterProductsByName('сумка', products);

    expect(products).toEqual(productsCopy);
  });

  it('Возвращает новый массив', () => {
    const filteredProducts = filterProductsByName('сумка', products);
    expect(filteredProducts).not.toBe(products);
  });

  it('Должна вернуть верный товар', () => {
    const filteredProducts = filterProductsByName('Кожаная сумка-тоут «Milano»', products);
    expect(filteredProducts.map(({ id }) => id)).toEqual([1]);
  });

  it('Должна вернуть верный товар по части названия', () => {
    const filteredProducts = filterProductsByName('Milano', products);
    expect(filteredProducts.map(({ id }) => id)).toEqual([1]);
  });

  it('Должна вернуть верный товар независимо от регистра', () => {
    const filteredProducts = filterProductsByName('miLAnO', products);
    expect(filteredProducts.map(({ id }) => id)).toEqual([1]);
  });

  it('Должна игнорировать пробелы по краям', () => {
    const filteredProducts = filterProductsByName('   miLAnO   ', products);
    expect(filteredProducts.map(({ id }) => id)).toEqual([1]);
  });

  it('Должна вернуть несколько совпавших товаров', () => {
    const filteredProducts = filterProductsByName('сумка', products);
    expect(filteredProducts.map(({ id }) => id)).toEqual([1, 2, 3, 4]);
  });

  it('Должна вернуть пустой массив, если ничего не найдено', () => {
    expect(filterProductsByName('', products)).toEqual([]);
    expect(filterProductsByName('несуществующий товар', products)).toEqual([]);
  });
});
