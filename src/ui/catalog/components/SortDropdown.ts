export const createSortDropdown = (onSortChange: (sort: string) => void): HTMLElement => {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <select class="select" id="sortSelect">
      <option value="default">По умолчанию</option>
      <option value="price-asc">Сначала дешёвые</option>
      <option value="price-desc">Сначала дорогие</option>
    </select>
  `;

  wrapper.querySelector('#sortSelect')?.addEventListener('change', (e) => {
    onSortChange((e.target as HTMLSelectElement).value);
  });

  return wrapper;
};
