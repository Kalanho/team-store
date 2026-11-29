import { createPageBaseStaticLayout } from '../ui/base';

export const appInit = (): void => {
  const pageBaseLayout = createPageBaseStaticLayout();
  document.body.append(pageBaseLayout);
};

export const homePageInit = (): void => {
  const pageMain = document.querySelector('main');

  if (pageMain === null) {
    throw new Error('На странице не найден main');
  }

  pageMain.innerHTML = '<h1>Добро пожаловать в MANTICORE</h1><p>Здесь будет каталог...</p>';
};
