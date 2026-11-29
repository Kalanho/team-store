import productsData from '../../data/products.json';
import type { Product } from '../../types/product';
import { createProductCard } from './components/ProductCard';
import { createFiltersSidebar, type FilterState } from './components/FiltersSidebar';
import { createSortDropdown } from './components/SortDropdown';

export const renderCatalogPage = (container: HTMLElement) => {
  const products = productsData as Product[];
  const categories = [...new Set(products.map((p) => p.category))];

  const state = {
    search: '',
    category: 'all',
    minPrice: '',
    maxPrice: '',
    sort: 'default',
  };

  container.innerHTML = `
    <div class="head">
      <h1 class="title">Каталог</h1>
      <div id="sort-container"></div>
    </div>
    <div class="layout">
      <div id="filters-container"></div>
      <div class="content">
        <div class="grid" id="products-grid"></div>
        <div class="empty" id="empty-state" style="display: none;">
          <p>По вашим фильтрам ничего не найдено.</p>
        </div>
      </div>
    </div>
  `;

  const grid = container.querySelector('#products-grid') as HTMLElement;
  const emptyState = container.querySelector('#empty-state') as HTMLElement;

  const update = () => {
    let filtered = [...products];

    if (state.search) {
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(state.search.toLowerCase()));
    }
    if (state.category !== 'all') {
      filtered = filtered.filter((p) => p.category === state.category);
    }
    if (state.minPrice) {
      filtered = filtered.filter((p) => p.price >= Number(state.minPrice));
    }
    if (state.maxPrice) {
      filtered = filtered.filter((p) => p.price <= Number(state.maxPrice));
    }

    if (state.sort === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    }

    grid.innerHTML = '';
    if (filtered.length === 0) {
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
      filtered.forEach((p) => grid.appendChild(createProductCard(p)));
    }
  };

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    state[key] = value;
    update();
  };

  container.querySelector('#filters-container')?.appendChild(createFiltersSidebar(categories, handleFilterChange));
  container.querySelector('#sort-container')?.appendChild(
    createSortDropdown((sort) => {
      state.sort = sort;
      update();
    }),
  );

  update();
};
