let CartModule = (()=>{
    let cartItems = [
        {
            name : 'Apple',
            quantity:1
        },
        {
            name:'knife',
            quantity:1
        }
    ]

    let print = (data) =>{
        cartItems.map(item =>{
            console.log(`${item.name} : ${item.quantity}`)
        })
    }

    let add = ({name,quantity}) => {
        cartItems.push({name,quantity})
        console.log(`added ${name,quantity}`)
    }

    let remove = (name) => {
        cartItems = cartItems.filter(item => item.name !== name)
        console.log(`removed ${name}`)
    }

    let update = (name,quantity) => {
        let itemToUpdate = cartItems.find(item => item.name === name)
        // console.log(itemToUpdate)
        itemToUpdate.quantity = quantity
        console.log(`updated ${name}`)
    }

    let total = ()=>{
        let totalQuantity = cartItems.reduce((accumulator,item) => accumulator + item.quantity,0)
        console.log(`Total quantity: ${totalQuantity}`)
    }

    let clearCart = ()=>{
        cartItems = []
        console.log(`cleared cart: ${cartItems}`)
    }

    return {
        getItems: () => print(cartItems),
        addItem : (name,quantity)=> add({name,quantity}),
        removeItem : (name) => remove(name),
        updateQuantity :(name,quantity) => update(name,quantity),
        getTotal:() => total(),
        clear : ()=> clearCart()
    }
})();

CartModule.getItems()
CartModule.addItem('anjal',1)
CartModule.getItems()
CartModule.removeItem('knife')
CartModule.getItems()
CartModule.updateQuantity('anjal',4)
CartModule.getItems()
CartModule.getTotal()
CartModule.clear()
CartModule.getItems()

console.log(CartModule.cartItems)
console.log(CartModule.cartItems.push({
    name:'akshay',
    quantity:1
}))