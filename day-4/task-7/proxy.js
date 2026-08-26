function reactive(target, viewCallbacks = []) {
    return new Proxy(target, {
        set(obj, property, value) {
            obj[property] = value
            viewCallbacks.forEach(callback => callback())
            return true;
        },
        get(obj, property) {
            console.log(`getting ${property}`)
            return obj[property]
        },
        deleteProperty(obj, property) {
            console.log(`deleting ${property}`)
            delete obj[property]
            return true
        }
    })
}

function addCallback(callback,list) {
    list.push(callback)
}

let views = []

const user = reactive({
    name: 'akshay',
    age: 22
}, views)

addCallback(() => {
    console.log(`updated ${user.age}`);
}, views)

user.age = 60
console.log(user.name)
delete user.age;
console.log(user.age)
console.log("age" in user);       // false
console.log({ ...user });         // { name: "akshay" }
console.log(Object.keys(user));