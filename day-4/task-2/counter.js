let counter = document.querySelector(".counter")
console.log(counter)

function easeOutCubic(value) {
    return 1 - Math.pow(1 - value,3)
}

let count = 0


function animateCounter(element,start,end,duration) {
    let startTime = null

    function animate(currentTime) {
        if (!startTime) startTime = performance.now()
        
        const elasped = currentTime - startTime
        const progress = Math.min(elasped / duration, 1)
        
        const easedProgress = easeOutCubic(progress)

        const currentValue = Math.floor(start + (end - start) * easedProgress)
        element.textContent = currentValue

        if (progress < 1) {
            requestAnimationFrame(animate)
        }
    }

    requestAnimationFrame(animate)
}

animateCounter(counter,0,1000,2000)