import { handleFilterChange } from '../events/handleFilterEvents';

const CATEGORY_NAMES: Record<string, string> = {
  bags: 'Сумки',
  belts: 'Ремни',
  cardholders: 'Картхолдеры',
};

export const createFiltersSidebar = (categories: string[]): HTMLElement => {
  const sidebar = document.createElement('aside');
  sidebar.className = 'sidebar';

  sidebar.innerHTML = `
    <div class="block">
      <h4 class="blockTitle">Поиск</h4>
      <input type="text" id="searchInput" class="search-input" placeholder="Название..." />
    </div>
    <div class="block">
      <h4 class="blockTitle">Категории</h4>
      <ul>
        <li><button data-category="all" class="active">Все изделия</button></li>
        ${categories
          .map(
            (category) => `
          <li>
            <button data-category="${category}">
              ${CATEGORY_NAMES[category] || category}
            </button>
          </li>
        `,
          )
          .join('')}
      </ul>
    </div>
    <div class="block">
      <h4 class="blockTitle">Цена</h4>
      <div class="priceRow">
        <input type="number" id="minPrice" placeholder="от" />
        <input type="number" id="maxPrice" placeholder="до" />
      </div>
    </div>
    <button class="reset" id="resetBtn">Сбросить фильтры</button>
  `;

  const searchInput = sidebar.querySelector('#searchInput') as HTMLInputElement;
  searchInput?.addEventListener('input', handleFilterChange);

  const categoryButtons = sidebar.querySelectorAll('[data-category]');
  categoryButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      categoryButtons.forEach((button) => button.classList.remove('active'));
      (e.target as HTMLElement).classList.add('active');
      handleFilterChange();
    });
  });

  const minInput = sidebar.querySelector('#minPrice') as HTMLInputElement;
  const maxInput = sidebar.querySelector('#maxPrice') as HTMLInputElement;
  minInput?.addEventListener('input', handleFilterChange);
  maxInput?.addEventListener('input', handleFilterChange);

  sidebar.querySelector('#resetBtn')?.addEventListener('click', () => {
    searchInput.value = '';
    minInput.value = '';
    maxInput.value = '';
    categoryButtons.forEach((button) => button.classList.remove('active'));
    (sidebar.querySelector('[data-category="all"]') as HTMLElement).classList.add('active');

    handleFilterChange();
  });

  return sidebar;
};
