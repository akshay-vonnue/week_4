const domReference = new Map()
const weakMapReference = new WeakMap()

function createReferenceUsingMap() {
    let button = document.createElement("button")
    button.innerText = 'click here'
    document.body.appendChild(button)

    domReference.set(button, 'click here button')
    
    document.body.removeChild(button)
    button =  null

    console.log(domReference.size)
}

createReferenceUsingMap()

function createReferenceUsingWeakMap() {
    let wmbutton = document.createElement("button")
    wmbutton.innerText = 'weakMap'
    document.body.appendChild(wmbutton)

    weakMapReference.set(wmbutton, 'weak map reference')
    console.log(weakMapReference)

    document.body.removeChild(wmbutton)

    wmbutton = null

    setTimeout(() => {
        console.log(weakMapReference)
    },5000)
}

createReferenceUsingWeakMap()

// class

const privateData = new WeakMap()

class User{
    constructor(name) {
        privateData.set(this,{name:name})
    }

    getName() {
        return privateData.get(this).name
    }
}

let user = new User("akshay")
console.log(user.getName())


// https://medium.com/@aayushpatniya1999/javascript-weakmap-and-weakset-solving-memory-leaks-with-weak-references-7c480a25db4f