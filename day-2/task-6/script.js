let deferredPrompt;
let installButton = document.querySelector('.install-button')

window.addEventListener('beforeinstallprompt',(e)=>{
    e.preventDefault()

    deferredPrompt = e

    // let response =  alert("do you want to install this application");
})

installButton.addEventListener('click',async()=>{
    deferredPrompt.prompt()

    const outcome = await deferredPrompt.userChoice;

    deferredPrompt = null;

    if(outcome === 'accepted'){
        console.log("user accepted installation")
    }else if(outcome === 'dismissed'){
        console.log("User dismissed installation")
    }
})