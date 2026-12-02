import { addProductToCart } from '../../../core/cart/itemsActions';
import type { Product } from '../../../types/product';
import { updateCartCountBadge } from '../../components/header';

export const createProductCard = (product: Product): HTMLElement => {
  const card = document.createElement('article');
  card.className = 'card';

  card.innerHTML = `
    <div class="imageWrap">
      <img src="/team-store/${product.image}" alt="${product.name}" class="image" loading="lazy" />
    </div>
    <div class="info">
      <h3 class="name">${product.name}</h3>
      <p class="short">${product.description || ''}</p>
      <div class="bottom">
        <div class="prices">
          <span class="price">${product.price} ₽</span>
        </div>
      </div>
      <button class="add-to-cart-btn" data-id="${product.id}">В корзину</button>
    </div>
  `;

  card.querySelector('.add-to-cart-btn')?.addEventListener('click', () => {
    addProductToCart(product);
    updateCartCountBadge();
  });

  return card;
};
