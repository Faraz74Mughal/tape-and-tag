export type Coupon = {
    code: string;
    type: "percentage" | "fixed";
    value: number;
    minTotal?: number;
    maxDiscount?: number
    expiresAt: Date;
}

export type DiscountResult =
    | { ok: true, discount: number, finalTotal: number }
    | { ok: false, error: string }

export function applyCoupon(total: number, coupon: Coupon): DiscountResult {
    let errorMessage = coupon.value <= 0 ? "Coupon value must be greater than zero" :
        total <= 0 ? "Total must be greater than zero" :
            coupon.expiresAt < new Date() ? "Coupon has expired" :
                coupon.type === "fixed" && coupon.value > total ? "Discount cannot be greater than total" :
                    coupon.type === "percentage" && coupon.value > 100 ? "Percentage value must be between 1 and 100" :
                        coupon.minTotal && total < coupon.minTotal ? `Coupon requires a minimum total of ${coupon.minTotal}` :
                            "";

    if (errorMessage) {
        return { ok: false, error: errorMessage }
    }

    let discount = 0;
    if (coupon.type === "fixed") {
        discount = coupon.value;
    } else if (coupon.type === "percentage") {
        discount = total * (coupon.value / 100);
        if (coupon.maxDiscount && discount > coupon.maxDiscount) {
            discount = coupon.maxDiscount;
        }
    }
    return { ok: true, discount, finalTotal: total - discount };
}
