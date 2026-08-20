let images = document.querySelectorAll("img[data-src]")
console.log(images)


let observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
        
        if(entry.isIntersecting){
            const image = entry.target

            image.src = image.dataset.src

            observer.unobserve(image)
        }

    });
})

images.forEach(img => {
    observer.observe(img)
});


let heading = document.querySelectorAll("h1[data-name]")
let header = document.querySelector("header")

let headingObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry =>{
        if(entry.isIntersecting){
            console.log(entry)
            console.log("heading")

            header.classList.toggle('header-position');
            header.innerHTML = entry.target.dataset.name
        }
    })
},{
    rootMargin:`-400px 0px`
})

heading.forEach(head =>{
    headingObserver.observe(head)
})


// stats-section-update using requestAnimationFrame


function animateCounter(element,start,end,duration){
    console.time("time taken:")
    const startTime = performance.now()
    
    
    function update(currentTime){
        console.log(currentTime)
        
        const elaspsed = currentTime - startTime
        const progress = Math.min(elaspsed / duration ,1)
        
        const easeOutQuad = progress * (2 - progress)
        const current = Math.floor(start + (end - start) * easeOutQuad)
        
        element.textContent = current.toLocaleString()
        
        
        if(progress < 1){
            requestAnimationFrame(update)
        }
    }
    
    requestAnimationFrame(update)
    console.timeEnd("time taken:")
}

const statsSection = document.querySelector(".stats-section")

const counterObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
        if(entry.isIntersecting){
            console.log('intersecting counter...')
            animateCounter(statsSection,0,1000,2000)
            counterObserver.unobserve(statsSection)
        }
    })
})

counterObserver.observe(statsSection)


// loading section

const bar = document.getElementById('progressBar');
  const btn = document.getElementById('startBtn');

  btn.addEventListener('click', () => {
    let progress = 0;
    bar.style.transform = 'scaleX(0)';

    function updateProgress() {
      setTimeout(() => {
        progress += 0.02;
        if (progress <= 1) {
          window.requestAnimationFrame(updateProgress);
        } else {
          progress = 1;
        }
        bar.style.transform = `scaleX(${progress})`;
      }, 50);
    }

    window.requestAnimationFrame(updateProgress);
  });

  let layoutShift = document.querySelector(".layout-test-section")

  layoutShift.classList.add('layout-shift')