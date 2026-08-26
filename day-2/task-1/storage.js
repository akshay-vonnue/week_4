
document.querySelector(`.save-to-local`).addEventListener('click',(e)=>{
    const data = document.querySelector(`#name`).value
    console.log(data)
    localStorage.setItem(`name`,data) 
    document.querySelector(`.local-storage-output`).textContent = data
})

function getDataFromStorage(){
    let lData = localStorage.getItem(`name`)
    if(!lData) return
    document.querySelector(`.local-storage-output`).textContent = lData

    let sData = sessionStorage.getItem(`email`)
    if(!sData) return
    document.querySelector(`.session-storage-output`).textContent =  sData
}

document.querySelector(`.save-to-session`).addEventListener('click',(e)=>{
    const data = document.querySelector(`#email`).value
    console.log(data)
    sessionStorage.setItem(`email`,data)
    document.querySelector(`.session-storage-output`).textContent = data
})

getDataFromStorage()


// class StorageManager{
//     constructor(){
//         this.storage = []
//     }

//     get(key){
//         let data = this.storage.find(item => item.key === key)
//         if(!data) return `item not found`
//         return data.value
//     }

//     set(key,value,ttl){
//         let data = {
//             key,
//             value,
//             ttl
//         } 
//         this.storage.push(data)
//     }

//     delete(key){
//         let index = this.storage.findIndex(item => item.key === key)
//         console.log(index)
//         this.storage.splice(index,1)
//     }
    
//     clear(){
//          this.storage = []
//     }

//     log(){
//         console.log(this.storage)
//     }
// }

// let instance = new StorageManager()
// instance.set(`name`,`akshay`,30)
// instance.set(`age`,`30`,31)

// instance.log()

// console.log(instance.get(`age`))

// instance.delete(`age`)
// instance.log()
// instance.clear()
// instance.log()


// wrapper

// class StorageManager{
//     get(key){
//         let data = localStorage.getItem(key)
//         if(!data) return `not found`

//         data = JSON.parse(data)
//         if(data.expiry > Date.now()){
//             return data.value
//         }else{
//             localStorage.removeItem(`key`)
//             return `item expired`
//         }
//     }

//     set(key,value,ttl){
//         console.log(`setting`,key,value,ttl)
//         let dataStore = {
//             value,
//             expiry: Date.now() + ttl
//         }
//         localStorage.setItem(key,JSON.stringify(dataStore))
//     }

//     delete(key){
//         console.log(`deleting ${key}`)
//         localStorage.removeItem(key)
//     }

//     clear(){
//         localStorage.clear()
//     }
// }

// let storageInstance = new StorageManager()
// storageInstance.set(`user1`,`fadhil`,60000)
// storageInstance.set(`user2`,`anjal`,10)
// storageInstance.set(`user3`,`delwin`,60000)
// storageInstance.set(`user4`,`sona`,10)

// setTimeout(() => {
//     console.log(storageInstance.get(`user2`))
// }, 100);

// console.log(storageInstance.get(`user1`))
// console.log(storageInstance.get(`no-user`))

// setTimeout(() => {
//     storageInstance.delete(`user4`)
// }, 3000);

// setTimeout(()=>{
//     storageInstance.clear()
// },4000)

// index db

let db
const request  = window.indexedDB.open(`testDatabase`,3)

request.onerror = (event) =>{
    console.log(`error: db creation failed`)
    console.log(event)
}

request.onupgradeneeded = (event) =>{
    db = request.result;

    const store = db.createObjectStore("cars",{keyPath:"id"})  // table : "cars" PK : id
    store.createIndex("cars_color",["color"],{unique:false})
    store.createIndex("color_and_make",["color","make"],{ // compund index
        unique:false
    })
}

request.onsuccess = (event) => {
    const db = request.result;

    const transaction = db.transaction("cars","readwrite")
    const store = transaction.objectStore("cars")
    const colorIndex = store.index("cars_color")
    const makeModelIndex = store.index("color_and_make")

    store.put({id:1,color:'red',make:'hyundai'})
    store.put({id:2,color:'red',make:'toyota'})
    store.put({id:3,color:'green',make:'maruti'})
    store.put({id:4,color:'blue',make:'fiat'})


    const idQuery = store.get(4);
    const colorQuery  = colorIndex.getAll(["red"])
    const colorMakeQuery = makeModelIndex.get(["blue","fiat"]);
    console.log(colorQuery)

    idQuery.onsuccess = ()=>{
        console.log('idQuery',idQuery.result)
    } 
    colorQuery.onsuccess = ()=>{
        console.log('colorQuery',colorQuery.result)
    } 
    colorMakeQuery.onsuccess = ()=>{
        console.log('colorMakeQuery',colorMakeQuery.result)
    } 

    transaction.oncomplete= ()=>{
        db.close();
    }
}



// https://dev.to/alexeagleson/how-to-use-indexeddb-to-store-data-for-your-web-application-in-the-browser-1o90