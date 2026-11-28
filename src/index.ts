import './style.css';
import { createHeader } from './components/Header';
import { createFooter } from './components/Footer';
const app = document.getElementById('app');

if (app) {
  app.innerHTML = '';
  const wrapper = document.createElement('div');
  wrapper.className = 'wrapper';
  wrapper.appendChild(createHeader());
  const main = document.createElement('main');
  main.className = 'main fade-in';
  main.id = 'page-content';
  main.innerHTML = '<h1>Добро пожаловать в MANTICORE</h1><p>Здесь будет каталог...</p>';
  wrapper.appendChild(main);
  wrapper.appendChild(createFooter());
  app.appendChild(wrapper);
}
