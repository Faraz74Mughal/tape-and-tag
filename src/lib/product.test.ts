import { expect, it, describe } from "vitest"
import { filterByCategory, Product, searchProducts, sortByPrice } from "./product"

function makeProduct(override: Partial<Product> = {}): Product {
    return {
        id: 1,
        name: "Blue Shirt",
        price: 2000,
        category: "men",
        stock: 10,
        ...override
    }
}

const products: Product[] = [
    makeProduct(),
    makeProduct({ id: 2, name: "Black Pant", price: 1500, category: "men" }),
    makeProduct({ id: 3, name: "Red Pant", price: 2500, category: "women" }),
    makeProduct({ id: 4, name: "Green Track Suit", price: 3000, category: "kids" }),
    makeProduct({ id: 5, name: "Gray Watch", price: 1000, category: "accessories" })
]


describe("product", () => {
    it("Men filter: 5 me se sirf 2 men wale aayen.", () => {
        expect(filterByCategory(products, "men").map((p) => p.name)).toEqual(["Blue Shirt", "Black Pant"])
    })

    it("SHIRT search: bare harfon me likha hai, phir bhi 'Blue Shirt' mil jaye.", () => {
        expect(searchProducts(products, "SHIRT").map((p) => p.name)).toEqual(["Blue Shirt"])
    })

    it("Khali search: sab 5 aa jayen.", () => {
        expect(searchProducts(products, "").map((p) => p.name)).toEqual(["Blue Shirt", "Black Pant", "Red Pant", "Green Track Suit", "Gray Watch"])
    })

    it("'jacket' search: jacket list me hai hi nahi, to khali list aaye.", () => {
        expect(searchProducts(products, "jacket").map((p) => p.name)).toEqual([])
    })

    it("Sasta pehle: price ki tarteeb 1000, 2000, 3000 ho.", () => {
        expect(sortByPrice(products, "lowToHigh").map((p) => p.price)).toEqual([1000, 1500, 2000, 2500, 3000])
    })

    it("Mehnga pehle: price ki tarteeb 3000, 2000, 1000 ho.", () => {
        expect(sortByPrice(products, "highToLow").map((p) => p.price)).toEqual([3000, 2500, 2000, 1500, 1000])
    })

    it("Asal list na badle: sort karne ke baad asal list waisi ki waisi rahe.", () => {
        const originalList = [...products]
        sortByPrice(products, "lowToHigh")
        expect(products).toEqual(originalList)
    })
})