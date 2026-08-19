let app = document.getElementById("app");
console.log(app)

function renderBreadCrumb(path){
    let splittedPath = path.split("/")
    console.log(splittedPath)
    let breadCrumb = document.querySelector(".bread-crumb-component")
    breadCrumb.replaceChildren()
    let l  = document.createElement("div")
    splittedPath.forEach(split => {
        if(split === ''){
            l.innerText += '/ >' 
        }else{
            l.innerText += `${split}>`
        }
    })
    breadCrumb.appendChild(l)
}

function render(path){
    if(path === '/home'){
        app.innerText = 'Home'
    }else if(path === '/about'){
        app.innerHTML = '<a href="/about/company_history">company history</a>'
    }else if(path === '/services'){
        app.innerText = 'Services'
    }else if(path === '/about/company_history'){
        console.log("inside COMPANY HISTORY")
        app.innerText = 'company history'
    }else{
        app.innerText = 'not found'
    }
    renderBreadCrumb(path)
}

document.querySelectorAll("a").forEach(element => {
    element.addEventListener('click',(e)=>{
        e.preventDefault()

        history.pushState(
            {section:element.getAttribute("href")},
            "",
            element.getAttribute("href")
        )

        console.log(element.getAttribute("href"))
        render(element.getAttribute("href"))
        urlSomething()
    })
});


window.addEventListener("popstate",(e)=>{
    // e.preventDefault()
    console.log(window.location.href)
    console.log(window.location.pathname)
    render(window.location.pathname)
    urlSomething()
})

function urlSomething(){
    let url = new URLSearchParams(window.location.search)
    console.log(url)
    if(url.size === 0) return
    document.querySelector('.search').value = url.get('search')
}

urlSomething()