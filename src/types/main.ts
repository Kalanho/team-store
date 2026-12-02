export interface Category {
  slug: string;
  name: string;
  image: string;
}

export interface Advantage {
  title: string;
  text: string;
}

export interface TeamMember {
  name: string;
  role: string;
  contribution: string[];
}

export const CATEGORIES: Category[] = [
  { slug: 'belts', name: 'Ремни', image: 'images/rem.jpg' },
  { slug: 'wallets', name: 'Картхолдеры', image: 'images/cartt.jpg' },
  { slug: 'bags', name: 'Сумки', image: 'images/summ.jpg' },
];

export const ADVANTAGES: Advantage[] = [
  { title: 'Натуральная кожа', text: 'Используем только качественное сырьё растительного дубления.' },
  { title: 'Ручная работа', text: 'Каждое изделие создаётся мастером вручную с любовью к деталям.' },
  { title: 'Бесплатная гравировка', text: 'Добавьте инициалы или памятный текст бесплатно при заказе.' },
  { title: 'Доставка по России и СНГ', text: 'Бережно упакуем и отправим транспортной компанией.' },
];

export const TEAM: TeamMember[] = [
  {
    name: 'Kalanho',
    role: 'Javascript-разработчик',
    contribution: [
      'Создание структуры данных (JSON-база)',
      'Разработка переиспользуемых UI-компонентов сайта',
      'Реализация функциональной части каталога (отрисовка товаров)',
      'Вёрстка и адаптивность ключевых страниц (главная, каталог, корзина)',
    ],
  },
  {
    name: 'Seloodka',
    role: 'Javascript-разработчик',
    contribution: [
      'Разработал функционал для фильтрации и корзины',
      'Написал тесты для фильтрации по TDD',
      'Настраивал и вёл доску задач проекта',
      'Создавал задачи и проверял PR',
      'Искал и фиксил баги',
    ],
  },
];
