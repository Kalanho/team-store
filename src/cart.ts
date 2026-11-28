export function getCartCount(): number {
  const cart = localStorage.getItem('cart');
  if (!cart) return 0;
  const items = JSON.parse(cart);
  return items.reduce((total: number, item: { quantity: number }) => total + item.quantity, 0);
}
