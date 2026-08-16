export function lightHouse(){
    console.log('lighthouse loaded')
    let imageList = document.querySelectorAll(".image")
    let overlay = document.getElementById('overlay')
    let overlayImage = document.querySelector(".overlay-main-img")
    let currentIndex = 0


    console.log(imageList)

    imageList.forEach((image,index) =>
        image.addEventListener('click',(e)=>{
            overlay.style.display = "block"
            document.body.classList.add('no-scroll')
            overlayImage.setAttribute("src",e.target.currentSrc)
            console.log("overlayimage:",index)
            console.log('imageList:',imageList[index])
            currentIndex = index
        })
    )

    function previousNav(){
        let nextIndex = (--currentIndex)%imageList.length
        const newImage = imageList[nextIndex].getAttribute("src")
        overlayImage.setAttribute("src",newImage)
        console.log("previousClicked")
    }

    function nextNav(){
        let nextIndex = (++currentIndex)%imageList.length
        const newImage = imageList[nextIndex].getAttribute("src")
        overlayImage.setAttribute("src",newImage)
        console.log("nextClicked")
    }

    console.log(document.querySelector(".previous-icon"))

    document.querySelector(".previous-icon").addEventListener('click',()=>{
        previousNav()
    })

    document.querySelector(".next-icon").addEventListener('click',()=>{
        nextNav()
    })

    document.addEventListener('keydown',(e)=>{
        if(e.key == "ArrowLeft"){
            previousNav()
        }
        if(e.key == "ArrowRight"){
            nextNav()
        }
        if(e.key == "Escape"){
            overlay.style.display = "none"
            document.body.classList.remove('no-scroll')
        }
    })

    document.querySelector(".close-icon").addEventListener('click',()=>{
        overlay.style.display = "none"
        document.body.classList.remove('no-scroll')
    })
}