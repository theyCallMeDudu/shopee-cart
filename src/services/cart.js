// quais ações meu carrinho pode fazer

// CASOS DE USO
// adicionar item no carrinho
async function addItem(userCart, item) {
    userCart.push(item);
}

// calcular total do carrinho
async function calculateTotal(userCart) {
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log("\nSHOPEE CART TOTAL:");
    console.log(`${result}`);
}

// deletar item do carrinho (todos)
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);

    if (index !== -1) {
        userCart.splice(index, 1);
    }
}

// remover item do carrinho (subtrair quantidade)
async function removeItem(userCart, item) {
    // find the index of the item
    const indexFound = userCart.findIndex((product) => product.name === item.name);

    // if it doesn't find the item
    if (indexFound === -1) {
        console.log("Item não encontrado");
        return;
    }

    // item > 1, deduct one item
    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1;
        return;
    }

    // item = 1, delete the item
    if (userCart[indexFound].quantity === 1) {
        userCart.splice(indexFound, 1);
        return;
    }
}

async function displayCart(userCart) {
    console.log("\nSOPEE CART LIST:");
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}x | Subtotal = ${item.subtotal()}`);
    });
}

export {
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displayCart
}

