import { setCouponStatus } from '../../localStorage/cart';
import { VALID_COUPON } from '../../types/cart';

const checkCouponValidity = (query: string, validCoupon: string = VALID_COUPON.name): boolean => {
  return query === validCoupon;
};

export const applyCoupon = (query: string): void => {
  const couponStatus = checkCouponValidity(query);
  setCouponStatus(couponStatus);
};
