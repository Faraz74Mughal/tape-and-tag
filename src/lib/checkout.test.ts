import { describe, it, expect } from "vitest"
import { calculateTotal } from "./checkout"
import { Coupon } from "./discount"


function makeItem(price: number = 2000, quantity: number = 1) {
    return {
        id: 1,
        name: "shirt",
        price,
        quantity,
        size: "M",
        color: "red"
    }
}

function makeCoupon(overrides: Partial<Coupon> = {}): Coupon {
    return {
        code: "FIXED500",
        type: "fixed",
        value: 500,
        expiresAt: new Date("2027-06-14T00:00:00Z"),
        ...overrides
    }
}

describe("checkout", () => {

    it("Subtotal 4000 hai, coupon nahi hai, delivery fee 250 hai. Grand Total 4250 hoga", () => {
        const item = makeItem(2000, 2);
        expect(calculateTotal([item])).toStrictEqual({
            subtotal: 4000,
            discount: 0,
            deliveryFee: 250,
            grandTotal: 4250
        })
    })

    it("Subtotal 6000 hai, delivery 5000 se zyada par free hai. Grand total 6000 hoga", () => {
        const item = makeItem(2000, 3);
        expect(calculateTotal([item])).toStrictEqual({
            subtotal: 6000,
            discount: 0,
            deliveryFee: 0,
            grandTotal: 6000
        })
    })

    it("Subtotal 6000 hai, 500 wala coupon laga, ab total 5500 hai.  Delivery free hogi", () => {
        const item = makeItem(2000, 3);
        const coupon = makeCoupon({ value: 500 });
        expect(calculateTotal([item], coupon)).toStrictEqual({
            subtotal: 6000,
            discount: 500,
            deliveryFee: 0,
            grandTotal: 5500
        })
    })

    it("Subtotal 5200 hai, 500 wala coupon laga, ab total 4700 hai. Agar free delivery discount ke baad wale total par hai to grand total 4950 hoga", () => {
        const item = makeItem(2000, 2);
        const item1 = makeItem(1200, 1);
        const coupon = makeCoupon({ value: 500 });
        expect(calculateTotal([item, item1], coupon)).toStrictEqual({
            subtotal: 5200,
            discount: 500,
            deliveryFee: 250,
            grandTotal: 4950
        })
    })

    it("Cart khali hai. Checkout summary error hoga", () => {
        expect(() => calculateTotal([])).toThrow("Cart is empty")
    })

    it("Subtotal 6000 hai, coupon 0 wala hai. Error hoga", () => {
        const item = makeItem(2000, 3);
        const coupon = makeCoupon({ value: 0 });
        expect(() => calculateTotal([item], coupon)).toThrow("Coupon value must be greater than zero")
    })

    it("Subtotal 5000 hai, free delivery hogi, ab total 5000 hai. Delivery free hogi", () => {
        const item = makeItem(2000, 2);
        const item2 = makeItem(1000, 1);
        expect(calculateTotal([item, item2])).toStrictEqual({
            subtotal: 5000,
            discount: 0,
            deliveryFee: 0,
            grandTotal: 5000
        })
    })

})


