type CartItem = {
    id:number;
    name:string;
    price:number;
    quantity:number;
    size?:string;
    color?:string;
}

export function isSameItem (item:CartItem,id:number,size?:string,color?:string){
    return item.id===id&&item.size===size&&item.color===color
}


// size and color may be or may be not requred. some cloth may be standerd size
// assAccessories may be size and color and may be not, like watch may be color and may be standerd and under garment it can be size and color



// i dont know item will be with id to plus quantity, and also plus with size and color, it is confusing for me
export function addItem(cart:CartItem[],newItem:CartItem) {
    const find = cart.some(
        x=>isSameItem(x,newItem.id,newItem.size,newItem.color))

    if(find){
        return cart.map(x=>{
            return isSameItem(x,newItem.id,newItem.size,newItem.color)?{...x,quantity:x.quantity+newItem.quantity}:x
        })
    }
    return [...cart,newItem]
}

export function removeItem(cart:CartItem[],productId: number, size: string, color: string) {
    const find = cart.filter(
        x=>!(isSameItem(x,productId,size,color)))

    return find;
}

export function updateQty(cart:CartItem[],productId: number, size: string, color: string, qty:number) {


        if(qty<0){
            throw new Error("Quantity cannot be negative")
        }
        const find = cart.some(
            x=>isSameItem(x,productId,size,color))

                if(find){
                    
                    if(qty===0){
                        return cart.filter(
                            x=>!(isSameItem(x,productId,size,color)))
                            }
                            return cart.map(x=>{
                                return isSameItem(x,productId,size,color)?{...x,quantity:qty}:x
                                })
                            }
                            return cart;
                        }
                        

  export function getTotalPrice(cart:CartItem[]) {
   return cart.reduce((acc:number,curr:CartItem)=>{
    return acc+(curr.price*curr.quantity)
   },0)
  }

  export function getTotalItems(cart:CartItem[]) {
    return cart.reduce((acc, curr) => acc + curr.quantity, 0);
  }




