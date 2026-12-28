import { describe, it, expect } from "vitest"
import { addItem, getTotalItems, getTotalPrice, removeItem, updateQty } from "./cart"

function makeShirt(size: string = "M") {
  return {
    id: 1,
    name: "shirt",
    price: 2000,
    quantity: 1,
    size: size,
    color: "red"
  }
}

describe("cart", () => {
  it("Khali cart ka count 0 hota ha", () => {
    expect(getTotalItems([])).toBe(0)
  });
  it("khali cart me shirt  add krne se 1 line aur total 2000 hota hai", () => {
    const cart = addItem([], makeShirt())
    expect(cart.length).toBe(1)
    expect(getTotalPrice(cart)).toBe(2000)
  });

  it("wahi shirt dobara add karne se 1 line, quantity 2 aur total 4000 hota hai", () => {

    const cart = addItem([], makeShirt())
    const cart2 = addItem(cart, makeShirt())
    expect(cart2.length).toBe(1)
    expect(cart2[0].quantity).toBe(2)
    expect(getTotalItems(cart2)).toBe(2)
    expect(getTotalPrice(cart2)).toBe(4000)
  });

  it("size L add karne se 2 lines, 3 shirts aur total 6000 hota hai", () => {


    const cart1 = addItem([], makeShirt("M"));
    const cart2 = addItem(cart1, makeShirt("M"));
    const cart3 = addItem(cart2, makeShirt("L"));

    expect(cart3.length).toBe(2);
    expect(getTotalItems(cart3)).toBe(3);
    expect(getTotalPrice(cart3)).toBe(6000);
  });

  it("quantity 0 karne se wo line remove ho jati hai", () => {

    const cart1 = addItem([], makeShirt());
    const cart2 = addItem(cart1, makeShirt("L"));
    const cart3 = updateQty(cart2, 1, 0, "M", "red");

    expect(cart3.length).toBe(1);
    expect(cart3[0].size).toBe("L");
    expect(getTotalItems(cart3)).toBe(1);
    expect(getTotalPrice(cart3)).toBe(2000);
  });

  it("remove item will be remove one line from the cart", () => {

    const cart1 = addItem([], makeShirt());
    const cart2 = addItem(cart1, makeShirt("L"));
    const cart3 = removeItem(cart2, 1, "M", "red");

    expect(cart3.length).toBe(1);
    expect(cart3[0].size).toBe("L");
    expect(getTotalItems(cart3)).toBe(1);
    expect(getTotalPrice(cart3)).toBe(2000);
  });

  it("negative quantity will be give an error", () => {
    const cart1 = addItem([], makeShirt());
    expect(() => updateQty(cart1, 1, -1, "M", "red")).toThrow("Quantity cannot be negative");
  });

})