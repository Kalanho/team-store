import { createPageBaseStaticLayout } from '../ui/base';
import { renderCartPage } from '../ui/cart/cartpage';
import { renderCatalogPage } from '../ui/catalog/CatalogPage';

const appInit = (): void => {
  const pageBaseLayout = createPageBaseStaticLayout();
  document.body.append(pageBaseLayout);
};

export const homePageInit = (): void => {
  appInit();
  const pageMain = document.querySelector('main');

  if (pageMain === null) {
    throw new Error('На странице не найден main');
  }

  pageMain.innerHTML = '<h1>Добро пожаловать в MANTICORE</h1><p>Здесь будет каталог...</p>';
};

export const catalogPageInit = (): void => {
  appInit();
  const pageMain = document.querySelector('main');

  if (pageMain === null) {
    throw new Error('На странице не найден main');
  }

  renderCatalogPage(pageMain);
};

export const cartPageInit = (): void => {
  appInit();
  const pageMain = document.querySelector('main');

  if (pageMain === null) {
    throw new Error('На странице не найден main');
  }

  renderCartPage(pageMain);
};
