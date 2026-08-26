export function searchFilter(){

    let timer;
    let heading;
    let p = document.createElement('p')
    p.innerText = "NO match found"

    let searchInputField = document.getElementById("search-service");
    let items = document.querySelectorAll(".service-item")

    console.log(searchInputField)

    let url = new URL(window.location.href)

    if(url.searchParams.size !== 0){
        console.log("parameter present")
        let value = url.searchParams.get("search");
        console.log(value)
        renderFromUrl(value)
    }

    console.log("before window pop")

    window.addEventListener('popstate',()=>{
        console.log(window.location.search)
        console.log("window pop state")
        searchInputField.value = window.location.search.substring(window.location.search.indexOf('=')+1).replace("+"," ")
        renderFromUrl(searchInputField.value)
    })


    document.getElementById("search-service").addEventListener('input',(e)=>{
        clearTimeout(timer)

        timer = setTimeout(() => {

            console.log(url)
            if(e.target.value){
                url.searchParams.set("search",e.target.value)
            }else{
                url.searchParams.delete("search")
            }
            window.history.pushState({}, '',url)
            console.log(window.history)

            let items = document.querySelectorAll(".service-item")

            renderFromUrl(e.target.value)

            const filteredCount = document.querySelectorAll(".filter-hide").length 
            if(filteredCount == items.length){
                document.querySelector("#no-result-found").classList.remove('no-result-found')
            }else{
                document.querySelector("#no-result-found").classList.add('no-result-found')
            }
        }, 300);
    })


    function renderFromUrl(value){
        searchInputField.value = value;

        items.forEach(item => {

            heading = item.querySelector("h2");
            let headingVal = heading.innerText

            let index = headingVal.toLowerCase().indexOf(value.toLowerCase())
            console.log(index)
            if(index>=0){
                const match = headingVal.substring(index , index + value.length)
                console.log("match",match)
                heading.innerHTML = headingVal.replace(match,`<span class="highlight">${match}</span>`);
            }
            if(index == -1){
                item.classList.add('filter-hide')
            }else{
                item.classList.remove('filter-hide')
            }            
        })
    }
}