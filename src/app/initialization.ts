import { createPageBaseStaticLayout } from '../ui/base';
import { renderCatalogPage } from '../ui/catalog/CatalogPage';
import { renderHomePage } from '../ui/main/mainpage';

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
  pageMain.innerHTML = renderHomePage();
};

export const catalogPageInit = (): void => {
  appInit();
  const pageMain = document.querySelector('main');

  if (pageMain === null) {
    throw new Error('На странице не найден main');
  }

  renderCatalogPage(pageMain);
};
