import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

const item1 = await createItem("Hotwheels Ferrari SF-26", 120.99, 1);
const item2 = await createItem("Hotwheels McLaren", 129.99, 2);

// add itens to cart
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.displayCart(myCart);

await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item1);

// delete item from cart
// await cartService.deleteItem(myCart, item2.name);

await cartService.displayCart(myCart);
await cartService.calculateTotal(myCart);