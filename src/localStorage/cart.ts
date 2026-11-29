import type { Cart, CartItem } from '../types/cart';

const createCartInLocalStorage = (): Cart => {
  const newCart: Cart = { cartItems: [], isCouponApplied: false };
  localStorage.setItem('cart', JSON.stringify(newCart));

  return newCart;
};

export const getCart = (): Cart => {
  const cart = localStorage.getItem('cart');

  if (cart === null) {
    return createCartInLocalStorage();
  }

  return JSON.parse(cart);
};

export const getCartItems = (): CartItem[] => {
  const cart = getCart();
  return cart.cartItems;
};

export const saveItemsToCart = (cartItems: CartItem[]): void => {
  const actualCart = getCart();
  const newCart = { ...actualCart, cartItems };

  localStorage.setItem('cart', JSON.stringify(newCart));
};

export const setCouponStatus = (isCouponApplied: boolean): void => {
  const actualCart = getCart();
  const newCart = { ...actualCart, isCouponApplied };

  localStorage.setItem('cart', JSON.stringify(newCart));
};
