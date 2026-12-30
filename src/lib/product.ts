export type Category = "men" | "women" | "kids" | "accessories";

export type Product = {
    id: number;
    name: string;
    price: number;
    description?: string;
    image?: string;
    category: Category;
    stock: number;

}

export function filterByCategory(products: Product[], category: Category): Product[] {
    return products.filter(product => product.category === category)
}

export function searchProducts(products: Product[], text: string): Product[] {
    return products.filter(product => product.name.toLocaleLowerCase().includes(text.toLocaleLowerCase().trim()))
}

export function sortByPrice(products: Product[], order: "lowToHigh" | "highToLow"): Product[] {
    const sortedProducts = [...products];
    if (order === "lowToHigh") {
        sortedProducts.sort((a, b) => a.price - b.price);
    } else {
        sortedProducts.sort((a, b) => b.price - a.price);
    }
    return sortedProducts;
}