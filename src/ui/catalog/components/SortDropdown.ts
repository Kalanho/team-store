export const createSortDropdown = (): HTMLElement => {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <select class="select">
      <option value="default">По умолчанию</option>
      <option value="price-asc">Сначала дешёвые</option>
      <option value="price-desc">Сначала дорогие</option>
    </select>
  `;
  return wrapper;
};
