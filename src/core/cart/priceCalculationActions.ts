import { getCart, getCartItems } from '../../localStorage/cart';
import { VALID_COUPON, type CartItem } from '../../types/cart';

const calcCouponDiscount = (totalAmount: number, discountRatio = VALID_COUPON.discountRatio) => {
  return totalAmount * discountRatio;
};

export const calcItemAmount = (item: CartItem): number => {
  return item.price * item.quantity;
};

export const calcTotalAmount = (): number => {
  const cartItems = getCartItems();
  const totalAmount = cartItems.reduce((acc, item) => acc + calcItemAmount(item), 0);

  return totalAmount;
};

export const calcTotalAmountWithCoupon = (): number => {
  const { cartItems, isCouponApplied } = getCart();
  const totalAmount = cartItems.reduce((acc, item) => acc + calcItemAmount(item), 0);

  return isCouponApplied ? calcCouponDiscount(totalAmount) : totalAmount;
};
