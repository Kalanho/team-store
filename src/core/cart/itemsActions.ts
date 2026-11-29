import { getCartItems, saveItemsToCart } from '../../localStorage/cart';
import type { CartItem } from '../../types/cart';
import type { Product } from '../../types/product';
import { addItemQty } from './quantityActions';

const makeCartItemFromProduct = (product: Product): CartItem => {
  const { id, name, price, color, image } = product;
  const cartItem: CartItem = { id, name, price, quantity: 1, color, image };

  return cartItem;
};

export const addProductToCart = (product: Product): void => {
  const cartItems = getCartItems();
  const isProductInCart = cartItems.some(({ id }) => id === product.id);

  if (isProductInCart) {
    addItemQty(product.id);
  } else {
    cartItems.push(makeCartItemFromProduct(product));
    saveItemsToCart(cartItems);
  }
};

export const removeItemFromCart = (itemId: number) => {
  const cartItems = getCartItems();
  const isItemInCart = cartItems.some(({ id }) => id === itemId);

  if (!isItemInCart) {
    throw new Error(`Товара с id: ${itemId} нет в корзине`);
  }

  const itemsWithoutRemovedItem = cartItems.filter(({ id }) => id !== itemId);
  saveItemsToCart(itemsWithoutRemovedItem);
};

export const clearCart = () => {
  const cartItems = getCartItems();
  const emptyCart: CartItem[] = [];

  if (cartItems.length === 0) {
    return;
  }

  saveItemsToCart(emptyCart);
};
