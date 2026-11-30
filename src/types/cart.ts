export const VALID_COUPON = { name: 'SALE10', discountRatio: 0.9 };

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
