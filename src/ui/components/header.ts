import { getCartItems } from '../../localStorage/cart';

export const createHeader = (): HTMLElement => {
  const header = document.createElement('header');
  header.className = 'header';

  const currentPath = window.location.pathname;
  const isActive = (path: string) => (currentPath === path ? 'active' : '');

  header.innerHTML = `
        <div class="headerInner">
            <a href="/team-store/" class="logo">
                <span class="logoMain">MANTICORE</span>
                <span class="logoTagline">изделия из кожи</span>
            </a>

            <nav class="desktopNav">
                <a href="/team-store/pages/catalog/" class="${isActive('/catalog')}">Каталог</a>
                <a href="/about" class="${isActive('/about')}">О нас</a>
                <a href="/contacts" class="${isActive('/contacts')}">Контакты</a>
            </nav>

            <div class="actions">
                <a href="/team-store/pages/cart/" class="cart">
                    Корзина ${createBadgeElement().outerHTML}
                </a>

                <button class="burgerBtn" aria-label="Открыть меню">
                    <div class="burgerIcon">
                        <span></span><span></span><span></span>
                    </div>
                </button>
            </div>
        </div>

        <div class="mobileMenu">
            <nav class="mobileNav">
                <a href="/team-store/pages/catalog/" class="mobileLink ${isActive('/catalog')}">Каталог</a>
                <a href="/about" class="mobileLink ${isActive('/about')}">О нас</a>
                <a href="/contacts" class="mobileLink ${isActive('/contacts')}">Контакты</a>
            </nav>
        </div>
    `;

  const burgerBtn = header.querySelector('.burgerBtn');
  const mobileMenu = header.querySelector('.mobileMenu');
  const burgerIcon = header.querySelector('.burgerIcon');

  if (burgerBtn && mobileMenu && burgerIcon) {
    burgerBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('mobileMenuOpen');
      burgerIcon.classList.toggle('burgerOpen');
    });
  }

  return header;
};

const getCartCount = (): number => {
  const cartItems = getCartItems();
  if (cartItems.length === 0) {
    return 0;
  }

  return cartItems.reduce((total, { quantity }) => total + quantity, 0);
};

const createBadgeElement = (): HTMLSpanElement => {
  const cartCount = getCartCount();
  const badgeElement = document.createElement('span');

  badgeElement.classList.add('badge');
  if (cartCount === 0) {
    badgeElement.classList.add('badge--hidden');
  } else {
    badgeElement.textContent = String(cartCount);
  }

  return badgeElement;
};

export const updateCartCountBadge = (): void => {
  const cartCount = getCartCount();
  const cartBadge = document.querySelector('.badge');
  if (cartBadge === null) {
    throw new Error('Элемент badge в header не найден');
  }

  if (cartCount === 0) {
    cartBadge.classList.add('badge--hidden');
    return;
  }

  cartBadge.classList.remove('badge--hidden');
  cartBadge.textContent = String(cartCount);
};
