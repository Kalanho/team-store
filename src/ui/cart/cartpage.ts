import { getCart } from '../../localStorage/cart';

import { applyCoupon } from '../../core/cart/applyCoupon';
import { removeItemFromCart, clearCart } from '../../core/cart/itemsActions';
import { addItemQty, decreaseItemQty } from '../../core/cart/quantityActions';
import { calcTotalAmount, calcItemAmount } from '../../core/cart/priceCalculationActions';

import './stylecart.css';

export const renderCartPage = (container: HTMLElement) => {
  const render = () => {
    const { cartItems, isCouponApplied } = getCart();
    const total = calcTotalAmount();

    container.innerHTML = `
      <div class="cart-page">
        <h1 class="cart-title">Корзина</h1>

        <div class="cart-layout">
          <div class="cart-items">
            ${
              cartItems.length === 0
                ? `<div class="cart-empty">Ваша корзина пуста</div>`
                : cartItems
                    .map(
                      (item) => `
                    <div class="cart-item" data-id="${item.id}">
                      <div class="cart-item__image">
                        <img src="${item.image}" alt="${item.name}" />
                      </div>

                      <div class="cart-item__info">
                        <a href="#" class="cart-item__name">${item.name}</a>
                        <div class="cart-item__variant">${item.color || ''}</div>
                        <button type="button" class="cart-item__remove" data-action="remove">Удалить</button>
                      </div>

                      <div class="cart-item__qty">
                        <button type="button" data-action="decrease">−</button>
                        <span>${item.quantity}</span>
                        <button type="button" data-action="increase">+</button>
                      </div>

                      <div class="cart-item__price">${calcItemAmount(item)} ₽</div>
                    </div>
                  `,
                    )
                    .join('')
            }
          </div>

          <div class="cart-summary">
            <h2 class="cart-summary__title">Итого</h2>

            <div class="cart-summary__row">
              <span>Товары</span>
              <span>${cartItems.reduce((acc, item) => acc + calcItemAmount(item), 0)} ₽</span>
            </div>

            <div class="cart-summary__row">
              <span>Доставка</span>
              <span>Рассчитывается при оформлении</span>
            </div>

            <div class="cart-promo">
              <input type="text" placeholder="Промокод" class="cart-promo__input" />
              <button type="button" class="cart-promo__btn" data-action="apply-coupon">Применить</button>
            </div>

            ${isCouponApplied ? `<div class="cart-promo__success">Промокод применен!</div>` : ''}

            <div class="cart-summary__total">
              <span>К оплате</span>
              <strong>${total} ₽</strong>
            </div>

            <button type="button" class="cart-checkout">Перейти к оформлению</button>
            <button type="button" class="cart-clear" data-action="clear">Очистить корзину</button>
          </div>
        </div>
      </div>
    `;
  };

  container.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const action = target.dataset.action;

    if (!action) return;

    const itemElement = target.closest('.cart-item') as HTMLElement;
    const itemId = itemElement ? Number(itemElement.dataset.id) : null;

    try {
      if (action === 'increase' && itemId) {
        addItemQty(itemId);
        render();
      }

      if (action === 'decrease' && itemId) {
        decreaseItemQty(itemId);
        render();
      }

      if (action === 'remove' && itemId) {
        removeItemFromCart(itemId);
        render();
      }

      if (action === 'clear') {
        clearCart();
        render();
      }

      if (action === 'apply-coupon') {
        const input = container.querySelector('.cart-promo__input') as HTMLInputElement;
        if (input && input.value) {
          applyCoupon(input.value);
          render();
        }
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    }
  });

  render();
};
