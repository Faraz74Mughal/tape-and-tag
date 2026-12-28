import {describe,it,expect} from "vitest"
import { addItem, getTotalItems, getTotalPrice, updateQty } from "./cart"

describe("cart",()=>{
    it("Khali cart ka count 0 hota ha",()=>{
        expect(getTotalItems([])).toBe(0)
    });
    it("khali cart me shirt  add krne se 1 line aur total 2000 hota hai",()=>{
         const shirt = {
            id:1,
            name:"shirt",
            price:2000,
            quantity:1,
            size:"M",
            color:"red"
        }
        const cart = addItem([],shirt)
      expect(cart.length).toBe(1)
      expect(getTotalPrice(cart)).toBe(2000)
    });

    it("wahi shirt dobara add karne se 1 line, quantity 2 aur total 4000 hota hai",()=>{
         const shirt = {
            id:1,
            name:"shirt",
            price:2000,
            quantity:1,
            size:"M",
            color:"red"
        }
        const cart = addItem([],shirt)
        const  cart2 =addItem(cart,shirt)
      expect(cart2.length).toBe(1)
      expect(cart2[0].quantity).toBe(2)
      expect(getTotalItems(cart2)).toBe(2)
      expect(getTotalPrice(cart2)).toBe(4000)
    });

    it("size L add karne se 2 lines, 3 shirts aur total 6000 hota hai", () => {
  const shirtM = {
   id:1,
            name:"shirt",
            price:2000,
            quantity:1,
            size:"M",
            color:"red"
  };
  const shirtL = {
     id:1,
            name:"shirt",
            price:2000,
            quantity:1,
            size:"L",
            color:"red"
  };

  const cart1 = addItem([], shirtM);
  const cart2 = addItem(cart1, shirtM);
  const cart3 = addItem(cart2, shirtL);

  expect(cart3.length).toBe(2);
  expect(getTotalItems(cart3)).toBe(3);
  expect(getTotalPrice(cart3)).toBe(6000);
});

it("quantity 0 karne se wo line remove ho jati hai", () => {
   const shirtM = {
   id:1,
            name:"shirt",
            price:2000,
            quantity:1,
            size:"M",
            color:"red"
  };
  const shirtL = {
     id:1,
            name:"shirt",
            price:2000,
            quantity:1,
            size:"L",
            color:"red"
  }
  const cart1 = addItem([], shirtM);
  const cart2 = addItem(cart1, shirtL);
  const cart3 = updateQty(cart2, 1, "M", "red", 0);

  expect(cart3.length).toBe(1);
  expect(cart3[0].size).toBe("L");
  expect(getTotalItems(cart3)).toBe(1);
  expect(getTotalPrice(cart3)).toBe(2000);
});
})