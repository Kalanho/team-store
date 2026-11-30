import type { Categories } from '../../../core/filter/filterProductsByCategory';
import type { PriceRange } from '../../../core/filter/filterProductsByPrice';
import type { Directions } from '../../../core/filter/sortProductsByPriceDirection';
import { getFilteredProducts, type filterOptions } from '../../../core/getFilteredProducts';
import type { Product } from '../../../types/product';
import { createProductCard } from '../components/ProductCard';

const getPriceSortDirection = (): Directions | null => {
  const sortSelect = document.querySelector<HTMLInputElement>('#sortSelect');
  if (sortSelect === null) {
    throw new Error('Не найден элемент управления сортировкой по цене');
  }

  const selectValue = sortSelect.value;
  if (selectValue === 'minToMax' || selectValue === 'maxToMin') {
    return selectValue;
  }

  return null;
};

const getPriceRange = (): PriceRange | null => {
  const minPriceInput = document.querySelector<HTMLInputElement>('#minPrice');
  const maxPriceInput = document.querySelector<HTMLInputElement>('#maxPrice');
  if (minPriceInput === null || maxPriceInput === null) {
    throw new Error('Нехватает необходимых полей для фильтрации цены в диапазоне');
  }

  const priceRange: PriceRange = {};
  const minPrice = minPriceInput.valueAsNumber;
  const maxPrice = maxPriceInput.valueAsNumber;

  if (isFinite(minPrice) && minPrice > 0) {
    priceRange.minPrice = minPrice;
  }
  if (isFinite(maxPrice) && maxPrice > 0) {
    priceRange.maxPrice = maxPrice;
  }

  if (minPrice > maxPrice) {
    return null;
  }
  return Object.keys(priceRange).length === 0 ? null : priceRange;
};

const getFilterName = (): string | null => {
  const searchInput = document.querySelector<HTMLInputElement>('#searchInput');
  if (searchInput === null) {
    throw new Error('На странице нет поля поиска по имени');
  }

  const query = searchInput.value.trim();
  return query.length === 0 ? null : query;
};

const getFilterCategory = (): Categories | null => {
  const activeButton = document.querySelector<HTMLButtonElement>('#filters-container .active');
  if (activeButton === null) {
    throw new Error('На странице нет кнопки с активным фильтром по категории');
  }

  return (activeButton.dataset.category as Categories) || null;
};

const getFilterOptions = (): filterOptions => {
  const filterOptions: filterOptions = {};
  const category = getFilterCategory();
  const name = getFilterName();
  const priceRange = getPriceRange();
  const priceSortDirection = getPriceSortDirection();

  if (category !== null) {
    filterOptions.category = category;
  }
  if (name !== null) {
    filterOptions.name = name;
  }
  if (priceRange !== null) {
    filterOptions.priceRange = priceRange;
  }
  if (priceSortDirection !== null) {
    filterOptions.priceSortDirection = priceSortDirection;
  }

  return filterOptions;
};

const createNotFoundMessage = (): HTMLElement => {
  const notFoundElement = document.createElement('div');
  notFoundElement.classList.add('empty');
  notFoundElement.setAttribute('id', 'empty-state');
  notFoundElement.textContent = 'По вашим фильтрам ничего не найдено.';

  return notFoundElement;
};

const renderProductCards = (products: Product[]): void => {
  const cardContainer = document.querySelector('#products-grid');
  if (cardContainer === null) {
    throw new Error('На странице отсутствует контейнер для карточек товара');
  }

  cardContainer.innerHTML = '';

  if (products.length > 0) {
    products.forEach((product) => {
      cardContainer.append(createProductCard(product));
    });
  } else {
    cardContainer.append(createNotFoundMessage());
  }
};

export const handleFilterChange = () => {
  const filteredProducts = getFilteredProducts(getFilterOptions());
  renderProductCards(filteredProducts);
};
