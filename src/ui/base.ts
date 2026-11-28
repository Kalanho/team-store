import { createFooter } from './components/Footer';
import { createHeader } from './components/Header';

export const createPageBaseStaticLayout = (): DocumentFragment => {
  const baseLayout = new DocumentFragment();

  const pageWrapper = document.createElement('div');
  const pageHeader = createHeader();
  const pageMain = document.createElement('main');
  const pageFooter = createFooter();

  pageWrapper.classList.add('wrapper');
  pageMain.classList.add('main');

  pageWrapper.append(pageHeader, pageMain, pageFooter);

  baseLayout.append(pageWrapper);

  return baseLayout;
};
