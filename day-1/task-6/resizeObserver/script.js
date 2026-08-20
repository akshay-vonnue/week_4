let container =  document.querySelector(".chart-container")
let bars = document.querySelectorAll(".bar")
console.log(bars)


const resizeObserver = new ResizeObserver((entries)=>{
    entries.forEach((entry) => {
        // bars[i]
        // console.log(i)
        console.log(entry.contentRect)
        bars.forEach((bar,index)=>{
            console.log(index)

            const scale = (index+1) / bars.length

            bar.style.width = `${entry.contentRect.width * scale}px`
            bar.style.backgroundColor = 'green'
        })
    })
})

resizeObserver.observe(container)

let mql = window.matchMedia("(width > 768px)");
let mql2 = window.matchMedia("(width > 1024px)")

mql.addEventListener('change',()=>{
    console.log("crossed 768px")
    document.querySelector(".mq-value").innerText = `crossed:768 px`;
})

mql2.addEventListener('change',()=>{
    console.log("crossed 1024px")
    document.querySelector(".mq-value").innerText = `crossed:1024 px`;
})