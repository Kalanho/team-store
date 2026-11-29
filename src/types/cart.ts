export const VALID_COUPON = 'SALE10';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  color: string;
  image: string;
  quantity: number;
}

export interface Cart {
  cartItems: CartItem[];
  isCouponApplied: boolean;
}
