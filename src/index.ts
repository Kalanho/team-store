import './style.css';
import { createPageBaseStaticLayout } from './ui/base';

document.body.append(createPageBaseStaticLayout());
const pageMain = document.querySelector('main');

if (pageMain === null) {
  throw new Error('На странице не найден main');
}

pageMain.innerHTML = '<h1>Добро пожаловать в MANTICORE</h1><p>Здесь будет каталог...</p>';
