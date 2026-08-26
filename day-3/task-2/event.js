export class EventEmitter{
    constructor(){
        this.observers = {}
    }

    on(event,listener){
        if(!this.observers[event]) this.observers[event] = []
        this.observers[event].push(listener)
    }

    off(event,listener){
        this.observers[event] = this.observers[event].filter(observer => observer !== listener);
    }

    once(event,listener){
        if(!this.observers[event]) return
        const wrapper = (...args)=>{
            this.off(event,wrapper)
            listener(...args)
        }
        this.on(event,wrapper)
    }

    emit(event,...args){
        console.log("emit")
        if(!this.observers[event]) return
        this.observers[event].forEach(listener => {
            listener(...args)
        });
    }

    log(event){
        console.log(this.observers[event])
    }
}

class UserStore extends EventEmitter{
    constructor(){
        super()
        this.users = []
    }

    addUser(name,age){
        this.users.push({
            name,
            age
        })
        this.emit("addUser")
        this.emit("*")
    }

    removeUser(name,age){
        this.users = this.users.filter(user => user.name !== name,age)
        this.emit("removeUser")
        console.log(this.users)
        this.emit("*")
    }

    updateUser(name,age){
        let userToUpdate = this.users.find(user => user.name === name)
        userToUpdate.age = age;
        this.emit("updateUser")
        console.log(this.users)
        this.emit("*")
    }
}


// let event = new EventEmitter()

// function two(...args){
//     console.log("two:",args)
// }

// function one(...args){
//     console.log("one:",args)
// }

// event.on("click",one)

// event.once("click",two)
// event.emit("click",two)

// event.log("click")

// event.off("click",one)

// event.log("click")

// event.emit("click",1,2,3)




// let user = new UserStore()

// user.on("*",()=>{
//     console.log("wildcard running")
// })

// user.on("addUser",()=>{
//     console.log("added user")
// })

// user.on("addUser",()=>{
//     console.log("setting up user")
// })

// user.on("removeUser",()=>{
//     console.log("removed user")
// })

// user.on("updateUser",()=>{
//     console.log("updated user")
// })

// user.addUser("akshay",12)
// user.addUser("anjal",22)

// user.removeUser("akshay",12)

// user.updateUser("anjal",23)