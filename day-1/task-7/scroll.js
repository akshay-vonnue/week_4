let total_item = 10000
let container_height = 500
let item_height = 50
let buffer_size = 5

const data = Array.from({length:total_item} , (_,i) => `Item no:${i+1}`)

let scrollHandler = document.querySelector(".scroll-handler")
let spacerDiv = document.querySelector(".spacer-div")
let container = document.querySelector(".container")

spacerDiv.style.height = `${total_item * item_height}px`

function scrollRender(){
    let scrollTop = scrollHandler.scrollTop

    const startIndex = Math.floor(scrollTop / item_height)
    const endIndex = Math.ceil((scrollTop + container_height) / item_height)

    // console.log("1")

    const visibleStart = Math.max(0,startIndex - buffer_size)
    const visibleEnd = Math.min(data.length,endIndex + buffer_size)

    const translateY = startIndex * item_height;
    container.style.transform = `translateY(${translateY}px)`

    // console.log("2")
    let scrollContainer = document.querySelector(".container")

    let list = "";

    for (let i = visibleStart; i < visibleEnd; i++) {
      list = list + `<div class="item">${data[i]}</div>`;
    }
    scrollContainer.innerHTML = list;

}

scrollRender()

document.querySelector('.scroll-handler').addEventListener('scroll',(e)=>{
    scrollRender()
})



// https://freedium-mirror.cfd/https://medium.com/@sohail_saifi/implementing-virtual-scrolling-for-lists-with-100k-items-65867980c917