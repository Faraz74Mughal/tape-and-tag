import { describe, it, expect } from "vitest"
import { applyCoupon, Coupon } from "./discount"

function makeCoupon(overrides: Partial<Coupon> = {}): Coupon {
  return {
    code: "FIXED500",
    type: "fixed",
    value: 500,
    expiresAt: new Date("2027-06-14T00:00:00Z"),
    ...overrides
  }
}

describe("discount", () => {

  it("Total 6000 hai, fixed coupon 500 off hai, final total 5500 hoga", () => {
    const coupon: Coupon = makeCoupon()
    expect(applyCoupon(6000, coupon)).toStrictEqual({ ok: true, discount: 500, finalTotal: 5500 })
  })


  it("Total sirf 300 hai, fixed coupon 500 off hai, error message dikhana hai", () => {
    const coupon: Coupon = makeCoupon()
    expect(applyCoupon(300, coupon)).toStrictEqual({ ok: false, error: "Discount cannot be greater than total" })
  })

  it("Coupon kehta hai: kam az kam 5000 ki shopping par chalega. Total 4000 hai. error message dikhana hai", () => {
    const coupon: Coupon = makeCoupon({ minTotal: 5000 })
    expect(applyCoupon(4000, coupon)).toStrictEqual({ ok: false, error: `Coupon requires a minimum total of 5000` })
  })


  it("Coupon ki date khatam ho chuki hai (expired). error message dikhana hai", () => {
    const coupon: Coupon = makeCoupon({
      expiresAt: new Date("2024-12-11T00:00:00Z")
    })

    expect(applyCoupon(4000, coupon)).toStrictEqual({ ok: false, error: `Coupon has expired` })
  })

  it("Percent coupon 10% hai, lekin zyada se zyada discount 1000 hai (max cap). Total 20000 hai. Total 19000 hoga", () => {
    const coupon: Coupon = makeCoupon({
      type: "percentage",
      value: 10,
      maxDiscount: 1000
    })

    expect(applyCoupon(20000, coupon)).toStrictEqual({ ok: true, discount: 1000, finalTotal: 19000 })
  })


  it("Total 0 hai, normal coupon hai. Expected: error", () => {
    const coupon: Coupon = makeCoupon()
    expect(applyCoupon(0, coupon)).toStrictEqual({ ok: false, error: "Total must be greater than zero" })
  })

  it("Coupon ki value 0 hai, total 6000 hai. Expected: error'.", () => {
    const coupon: Coupon = makeCoupon({ value: 0 })
    expect(applyCoupon(6000, coupon)).toStrictEqual({ ok: false, error: "Coupon value must be greater than zero" })
  })

  it("Total 500 hai, coupon 500 off hai. Expected: kamyabi, discount 500, final total 0.", () => {
    const coupon: Coupon = makeCoupon()
    expect(applyCoupon(500, coupon)).toStrictEqual({ ok: true, discount: 500, finalTotal: 0 })
  })

  it("Percent coupon 150% hai, total 6000 hai. Expected: error.", () => {
    const coupon: Coupon = makeCoupon({ value: 150, type: "percentage" })
    expect(applyCoupon(6000, coupon)).toStrictEqual({ ok: false, error: "Percentage value must be between 1 and 100" })
  })

})