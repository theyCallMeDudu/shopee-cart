// quais ações um item no carrinho pode fazer/sofrer

// CASOS DE USO
// criar item com subtotal certo (já precisa vir calculado)
async function createItem(name, price, quantity) {
    return {
        name,
        price,
        quantity,
        subtotal: () => price * quantity,
    }
}

export default createItem;