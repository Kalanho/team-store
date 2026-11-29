export const createHeader = (): HTMLElement => {
  const header = document.createElement('header');
  header.className = 'header';

  const cartCount = getCartCount();
  const cartBadge = cartCount > 0 ? `<span class="badge">${cartCount}</span>` : '';
  const currentPath = window.location.pathname;
  const isActive = (path: string) => (currentPath === path ? 'active' : '');

  header.innerHTML = `
        <div class="headerInner">
            <a href="/" class="logo">
                <span class="logoMain">MANTICORE</span>
                <span class="logoTagline">изделия из кожи</span>
            </a>

            <!-- Десктопное меню -->
            <nav class="desktopNav">
                <a href="/team-store/pages/catalog/" class="${isActive('/catalog')}">Каталог</a>
                <a href="/about" class="${isActive('/about')}">О нас</a>
                <a href="/contacts" class="${isActive('/contacts')}">Контакты</a>
            </nav>

            <div class="actions">
                <a href="/cart" class="cart">
                    Корзина ${cartBadge}
                </a>

                <button class="burgerBtn" aria-label="Открыть меню">
                    <div class="burgerIcon">
                        <span></span><span></span><span></span>
                    </div>
                </button>
            </div>
        </div>

        <!-- Мобильное меню -->
        <div class="mobileMenu">
            <nav class="mobileNav">
                <a href="/catalog" class="mobileLink ${isActive('/catalog')}">Каталог</a>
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

interface CartItem {
  quantity: number;
}

const getCartCount = (): number => {
  const cart = localStorage.getItem('cart');
  if (!cart) return 0;
  try {
    const items: CartItem[] = JSON.parse(cart);
    return items.reduce((total: number, item: CartItem) => total + (item.quantity || 1), 0);
  } catch {
    return 0;
  }
};
