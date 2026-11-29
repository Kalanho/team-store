import { getCartItems, saveItemsToCart } from '../../localStorage/cart';

export const addItemQty = (itemId: number): void => {
  const currentItems = getCartItems();
  const findItem = currentItems.find(({ id }) => id === itemId);

  if (findItem === undefined) {
    throw new Error(`Товара с id: ${itemId} нет в корзине`);
  }

  findItem.quantity += 1;
  saveItemsToCart(currentItems);
};

export const decreaseItemQty = (itemId: number): void => {
  const currentItems = getCartItems();
  const findItem = currentItems.find(({ id }) => id === itemId);

  if (findItem === undefined) {
    throw new Error(`Товара с id: ${itemId} нет в корзине`);
  }
  if (findItem.quantity === 1) {
    throw new Error(`Количество товара в корзине не может быть меньше 1`);
  }

  findItem.quantity -= 1;
  saveItemsToCart(currentItems);
};

export const setItemQty = (itemId: number, quantity: number): void => {
  const currentItems = getCartItems();
  const findItem = currentItems.find(({ id }) => id === itemId);

  if (findItem === undefined) {
    throw new Error(`Товара с id: ${itemId} нет в корзине`);
  }
  if (quantity < 1) {
    throw new Error(`Количество устанавливаемого товара не может быть меньше 1`);
  }

  findItem.quantity = quantity;
  saveItemsToCart(currentItems);
};
