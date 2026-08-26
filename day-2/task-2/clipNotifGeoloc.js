console.log("loaded clipboard script")

let inputs = document.querySelectorAll('input')
inputs.forEach(input => {
    let copyToClipBoardButton = document.createElement('button')
    copyToClipBoardButton.innerText = 'copy'
    copyToClipBoardButton.addEventListener('click',(e)=>{
        e.preventDefault()
        let dataToBeCopied = copyToClipBoardButton.closest("div").querySelector("input").value;

        navigator.clipboard.writeText(dataToBeCopied)

        copyToClipBoardButton.innerText = 'copied'
        copyToClipBoardButton.classList.toggle('button-success')
        setTimeout(()=>{
            copyToClipBoardButton.innerText = 'copy'
            copyToClipBoardButton.classList.toggle('button-success')
        },1200)
    })

    input.closest("div").appendChild(copyToClipBoardButton)
});

let p = document.querySelectorAll("p")
p.forEach(element => {
    console.log(element)
    let copyToClipBoardButton = document.createElement('button')
    copyToClipBoardButton.innerText = 'copy'
    copyToClipBoardButton.addEventListener('click',(e)=>{
        e.preventDefault()
        let dataToBeCopied = element.innerText;
        navigator.clipboard.writeText(dataToBeCopied)

        copyToClipBoardButton.innerText = 'copied'
        copyToClipBoardButton.classList.toggle(`button-success`)

        setTimeout(() => {
            copyToClipBoardButton.innerText = `copy`
            copyToClipBoardButton.classList.toggle('button-success')
        }, 1200);
    })

    element.closest("div").appendChild(copyToClipBoardButton)
})

// enable-notification
document.querySelector('.enable-notification-btn').addEventListener('click',function(e){
    Notification.requestPermission().then((result) => {
        this.innerText = result === 'granted' ? 'notification enabled' : 'notification disabled'
    })
})

// submit handler
document.querySelector(".submit-btn").addEventListener('click',(e)=>{
    e.preventDefault()
    const text = `form submitted successfully`
    const notification = new Notification("PROFILE",{
        body:text
    })
})

// location handler

document.querySelector('.detect-loc-btn').addEventListener('click',function(e){
    e.preventDefault()

    let btn = document.querySelector(".detect-loc-btn") 

    const options = {
        enableHighAccuracy : true,
        timeout : 5000,
        maximumAge:0
    }

    function success(pos){
        btn.innerText = `location detected`
        btn.classList.toggle(`button-success`)
        const crd = pos.coords;
        console.log(crd.latitude)
        console.log(crd.longitude)
        document.querySelector("#latitude").value = crd.latitude
        document.querySelector("#longitude").value = crd.longitude
    }

    function error(err){
        btn.classList.toggle('button-error');    
        btn.innerText = err.message
        console.log(err)
    }

    console.log(navigator.geolocation.getCurrentPosition(success,error,options))
})

// share details
document.querySelector(".share-details-btn").addEventListener("click",async(e)=>{
    console.log("hi")
    let dataToBeShared = {
        title:'hi',
        text:'bye',
        url : `https://blog.openreplay.com/exploring-the-web-share-api/`
    }

   if(navigator.canShare && navigator.canShare(dataToBeShared)){
    console.log(dataToBeShared)
    await navigator.share(dataToBeShared)
   }else{
    document.querySelector(".share-details").replaceChildren()
    let fallbackBtn = document.createElement("button")
    fallbackBtn.innerText = 'copy url'
    document.querySelector('.share-details').appendChild(fallbackBtn)

    fallbackBtn.addEventListener('click',()=>{
        navigator.clipboard.writeText(dataToBeShared.url)
    })
   }
   
})      