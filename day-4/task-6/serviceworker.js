let array;

self.addEventListener("install", (e) => {
    console.log("installed")
})

self.addEventListener("message", (e) => {
    array = Array.from({ length: 100000 }, (_, i) => ({
        number : Math.random() * 100000
    }))

    // console.log(array)

    let sortedArray = array.sort((a, b) => a.number - b.number)

    e.source.postMessage(sortedArray)
})