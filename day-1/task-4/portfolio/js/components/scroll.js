export function ScrollAnimation(){
    console.log("loading scroll animation")

    const heading = document.querySelectorAll(".head")
    const cards = document.querySelectorAll(".home-grid-item")
    
    const observer = new IntersectionObserver(entries =>{
        entries.forEach(entry =>{
            entry.target.classList.toggle("visible",entry.isIntersecting)
        })
    })
    
    const cardsObserver = new IntersectionObserver(entries =>{
        console.log(entries)
        entries.forEach(entry => {
            entry.target.classList.toggle("visible",entry.isIntersecting)
        })
    })
    
    heading.forEach(heading =>{
        observer.observe(heading)
    })
    
    cards.forEach(card => {
        cardsObserver.observe(card)
    })
    
    function scrollBarAnimation(){
        const progress = (window.scrollY / document.body.scrollHeight) * 100;
        document.querySelector('.scroll-progress').style.width = ("--progress",`${progress*2}%`);
    }
    
    document.addEventListener('scroll',()=>{
        requestAnimationFrame(scrollBarAnimation)
    })
}


export function backToTopButton(){
    const scrollButton = document.querySelector(".back-to-top-button");
    scrollButton.addEventListener('click',()=>{
        window.scrollTo({
            top:0,
            behavior:"smooth"
        })
    })
    
    document.addEventListener('scroll',()=>{
        if(window.scrollY >= 300){
            console.log(window.scrollY)
            scrollButton.style.display  = "block";
        }else{
            scrollButton.style.display  = "none";
        }
    })
    
}