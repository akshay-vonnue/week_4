let total_item = 1000
let container_height = 500
let item_height = 50
let buffer_size = 5

const data = Array.from({length:total_item} , (_,i) => `Item no:${i+1}`)

let scrollHandler = document.querySelector(".scroll-handler")
let spacerDiv = document.querySelector(".spacer-div")
let container = document.querySelector(".container")

spacerDiv.style.height = `${total_item * item_height}px`

function scrollRender(){
    const pStart = performance.now()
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
    const pEnd = performance.now()

    console.log('virtual scroll:',pEnd-pStart)
}

scrollRender()

document.querySelector('.scroll-handler').addEventListener('scroll',(e)=>{
    scrollRender()
})

let nodeRenderer = document.querySelector(".node-parent")

function renderNodes(){
    let nStart = performance.now()
    data.forEach(item => {
        let div = document.createElement("div")
        div.innerText = item
        nodeRenderer.appendChild(div)
    });
    let nEnd = performance.now()
    console.log("node render:",nEnd - nStart)
}

renderNodes()



const lcpObserver = new PerformanceObserver((entryList) =>{
    const entries = entryList.getEntries()
    const lastEntry = entries[entries.length - 1]
    console.log('LCP:',lastEntry.startTime)
}) 

lcpObserver.observe({type:`largest-contentful-paint`,buffered:true})

let clsValue = 0
const clsObserver = new PerformanceObserver((entryList) => {
  for (const entry of entryList.getEntries()) {
    if (!entry.hadRecentInput) {
      clsValue += entry.value;
    }
  }
  console.log("CLS:", clsValue);
});

clsObserver.observe({ type: "layout-shift", buffered: true });


// CLS
// https://freedium-mirror.cfd/https://hohanga.medium.com/mastering-web-performance-a-deep-dive-into-lcp-cls-and-fid-16b6e8f30343

// virtual scroll
// https://freedium-mirror.cfd/https://medium.com/@sohail_saifi/implementing-virtual-scrolling-for-lists-with-100k-items-65867980c917