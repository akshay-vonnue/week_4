let nameInput = document.querySelector(".name")
let emailInput = document.querySelector(".email")
let para = document.querySelector(".para")

let form = {
    name: '',
    email:''
}

let formViews = []

function updatePara() {
    console.log("updating p:",form)
    para.textContent = `the name of the student is ${proxy.name} and email is ${proxy.email}`
}

function addViewers(callback,list) {
    list.push(callback)
}

addViewers(updatePara,formViews)

function reactive(target, views = []) {
    return new Proxy(target, {
        set(obj, property, value) {
            console.log("setting property...")
            obj[property] = value 
            views.forEach(view => view())
        }
    })
}

let proxy = reactive(form,formViews)

nameInput.addEventListener("input", (e) => {
    console.log("name change")
    proxy.name = e.target.value
    console.log(e.target.value)
})

emailInput.addEventListener("input", (e) => {
    console.log("email change")
    proxy.email = e.target.value
})