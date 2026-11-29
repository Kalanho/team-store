export interface FilterState {
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
}

const CATEGORY_NAMES: Record<string, string> = {
  bags: 'Сумки',
  belts: 'Ремни',
  cardholders: 'Картхолдеры',
};

export const createFiltersSidebar = (
  categories: string[],
  onFilterChange: (key: keyof FilterState, value: string) => void,
): HTMLElement => {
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
        <li><button data-cat="all" class="active">Все изделия</button></li>
        ${categories
          .map(
            (cat) => `
          <li>
            <button data-cat="${cat}">
              ${CATEGORY_NAMES[cat] || cat}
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
  searchInput?.addEventListener('input', () => onFilterChange('search', searchInput.value));

  const catBtns = sidebar.querySelectorAll('[data-cat]');
  catBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      catBtns.forEach((b) => b.classList.remove('active'));
      (e.target as HTMLElement).classList.add('active');
      onFilterChange('category', (e.target as HTMLElement).dataset.cat!);
    });
  });

  const minInput = sidebar.querySelector('#minPrice') as HTMLInputElement;
  const maxInput = sidebar.querySelector('#maxPrice') as HTMLInputElement;
  minInput?.addEventListener('input', () => onFilterChange('minPrice', minInput.value));
  maxInput?.addEventListener('input', () => onFilterChange('maxPrice', maxInput.value));

  sidebar.querySelector('#resetBtn')?.addEventListener('click', () => {
    searchInput.value = '';
    minInput.value = '';
    maxInput.value = '';
    catBtns.forEach((b) => b.classList.remove('active'));
    (sidebar.querySelector('[data-cat="all"]') as HTMLElement).classList.add('active');

    onFilterChange('search', '');
    onFilterChange('category', 'all');
    onFilterChange('minPrice', '');
    onFilterChange('maxPrice', '');
  });

  return sidebar;
};
