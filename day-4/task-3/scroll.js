const TOTAL_ITEMS = 10000
const CONTAINER_HEIGHT = 500
const ITEM_HEIGHT = 50
const BUFFER_SIZE = 5

const data = Array.from(
    { length: TOTAL_ITEMS },
    (_, i) => `item no: ${i}`
)

const scrollHandler = document.querySelector(".scroll-handler")
const spacerDiv = document.querySelector(".spacer-div")
const scrollContainer = document.querySelector("#container")

spacerDiv.style.height = `${TOTAL_ITEMS * ITEM_HEIGHT}px`

function scrollRender() {
    const scrollTop = scrollHandler.scrollTop

    const start = Math.floor(scrollTop / ITEM_HEIGHT)
    const end = Math.ceil(
        (scrollTop + CONTAINER_HEIGHT) / ITEM_HEIGHT
    )

    const visibleStart = Math.max(0, start - BUFFER_SIZE)
    const visibleEnd = Math.min(data.length, end + BUFFER_SIZE)

    const translateY = visibleStart * ITEM_HEIGHT

    scrollContainer.style.transform = `translateY(${translateY}px)`

    let list = ""

    for (let i = visibleStart; i < visibleEnd; i++) {
        list += `<div class="item">${data[i]}</div>`
    }

    scrollContainer.innerHTML = list
}

let timer;
let throttling;

// scrollHandler.addEventListener("scroll", () => {
//     clearTimeout(timer)
//     timer = setTimeout(() => {
//         scrollRender()
//     },300)
// })

scrollHandler.addEventListener("scroll", () => {
    throttling = false
    if (!throttling) {
        requestAnimationFrame(() => {
            console.log("inside rAF")
            scrollRender()
            throttling = false
        })
        throttling = true
    }
})

scrollRender()
