export const createFiltersSidebar = (categories: string[]): HTMLElement => {
  const sidebar = document.createElement('aside');
  sidebar.className = 'sidebar';

  const CATEGORY_NAMES: Record<string, string> = {
    bags: 'Сумки',
    belts: 'Ремни',
    cardholders: 'Картхолдеры',
  };

  sidebar.innerHTML = `
    <div class="block">
      <h4 class="blockTitle">Поиск</h4>
      <input type="text" class="search-input" placeholder="Название..." />
    </div>
    <div class="block">
      <h4 class="blockTitle">Категории</h4>
      <ul>
        <li><button class="active">Все изделия</button></li>
        ${categories
          .map(
            (cat) => `
          <li><button>${CATEGORY_NAMES[cat] || cat}</button></li>
        `,
          )
          .join('')}
      </ul>
    </div>
    <div class="block">
      <h4 class="blockTitle">Цена</h4>
      <div class="priceRow">
        <input type="number" placeholder="от" />
        <input type="number" placeholder="до" />
      </div>
    </div>
    <button class="reset">Сбросить фильтры</button>
  `;

  return sidebar;
};
