let user = {
    name: 'akshay',
    age: 22,
    job: 'developer'
}

const proxy = new Proxy(user, {
    get(target, property) {
        console.log(`getting ${property} : ${target[property]}`)
        return target[property]
    },
    set(target, property, value) {
        console.log(`setting ${property} to ${value}`)
        target[property] = value
        return true
    }
})

proxy.name
proxy.age = 31

console.log(user)