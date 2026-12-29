import { CartItem, getTotalPrice } from "./cart";
import { applyCoupon, Coupon } from "./discount";


export const FREE_DELIVERY_LIMIT = 5000;
export const DELIVERY_FEE = 250;

export function calculateTotal(cart: CartItem[], coupon?: Coupon) {

    if (cart.length === 0) { throw new Error("Cart is empty") }

    const subTotal = getTotalPrice(cart);
    const couponResult = coupon ? applyCoupon(subTotal, coupon) : null;
    if (couponResult && !couponResult.ok) throw new Error(couponResult.error);
    const discount = couponResult && couponResult.ok ? couponResult.discount : 0;
    const deliveryFee = (subTotal - discount) < FREE_DELIVERY_LIMIT ? DELIVERY_FEE : 0;

    return {
        subtotal: subTotal,
        discount: discount,
        deliveryFee: deliveryFee,
        grandTotal: subTotal + deliveryFee - discount
    }
}