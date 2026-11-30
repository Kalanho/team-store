import { handleFilterChange } from '../events/handleFilterEvents';

export const createSortDropdown = (): HTMLElement => {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <select class="select" id="sortSelect">
      <option value="default">По умолчанию</option>
      <option value="minToMax">Сначала дешёвые</option>
      <option value="maxToMin">Сначала дорогие</option>
    </select>
  `;

  wrapper.querySelector('#sortSelect')?.addEventListener('change', handleFilterChange);
  return wrapper;
};
