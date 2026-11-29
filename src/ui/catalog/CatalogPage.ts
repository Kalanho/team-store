import productsData from '../../data/products.json';
import type { Product } from '../../types/product';
import { createProductCard } from './components/ProductCard';
import { createFiltersSidebar } from './components/FiltersSidebar';
import { createSortDropdown } from './components/SortDropdown';

export const renderCatalogPage = (container: HTMLElement) => {
  const products: Product[] = productsData;
  const categories = [...new Set(products.map((p) => p.category))];

  container.innerHTML = `
    <div class="head">
      <h1 class="title">Каталог</h1>
      <div id="sort-container"></div>
    </div>
    <div class="layout">
      <div id="filters-container"></div>
      <div class="content">
        <div class="grid" id="products-grid"></div>
      </div>
    </div>
  `;

  container.querySelector('#filters-container')?.appendChild(createFiltersSidebar(categories));
  container.querySelector('#sort-container')?.appendChild(createSortDropdown());

  const grid = container.querySelector('#products-grid') as HTMLElement;
  products.forEach((product) => grid.appendChild(createProductCard(product)));
};
