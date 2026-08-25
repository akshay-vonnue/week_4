let sortedArray;

navigator.serviceWorker.register("./serviceworker.js")

navigator.serviceWorker.ready.then(registration => {
    registration.active.postMessage("send sorted array")
})

navigator.serviceWorker.addEventListener("message", (e) => {
    console.log("service worker message", e)
    sortedArray = e.data

    renderSortedArray()
})

function renderSortedArray() {
    for (let i = 0; i < 100000; i++){
        let div = document.createElement("div")
        div.innerText = sortedArray[i].number
        document.body.appendChild(div)
    }
}

// function renderOnMainThread(){
//     array = Array.from({ length: 100000 }, (_, i) => ({
//         number : Math.random() * 100000
//     }))

//     sortedArray = array.sort((a, b) => a.number - b.number)

//     renderSortedArray()
// }

// renderOnMainThread()