export function navFeatures(){
    let menuButton = document.querySelector(".hamburger-menu-button")
    let mobileNavContent = document.querySelector(".mobile-nav-display")
    let hamburgerMenuIcon = document.querySelector(".hamburger-icon");

    function closeDrawer(){
        mobileNavContent.classList.add('mobile-nav-display')
    }

    menuButton.addEventListener('click',()=>{
        mobileNavContent.classList.toggle('mobile-nav-display')
    })

    hamburgerMenuIcon.addEventListener('keydown',(e)=>{
        if(e.key === 'Enter'){
            mobileNavContent.classList.toggle('mobile-nav-display')
        }
    })

    document.addEventListener('keydown',(e)=>{
        if(e.key === 'Escape'){
            closeDrawer()
        }
    })
}