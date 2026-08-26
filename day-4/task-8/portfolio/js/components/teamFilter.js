import { fetchJSON } from "../utils.js";

export async function teamFilter(){
    let url = `https://jsonplaceholder.typicode.com/users`

    let users = await fetchJSON(url)
    let department = ["development","operations"]

    let opsSection = document.querySelector(".ops")
    let devSection = document.querySelector(".dev")
    let devGrid = document.querySelector(".development-grid")
    let opsGrid = document.querySelector('.operations-grid')    

    if(users.length ===  undefined){
        console.log("inside fetch error handler in team")
        opsGrid.replaceChildren()
        devGrid.replaceChildren()

        let retryButton = document.createElement("button")
        retryButton.innerText = 'retry'

        let opsretryButton = document.createElement("button")
        opsretryButton.innerText = 'retry'

        opsGrid.appendChild(opsretryButton)
        devGrid.appendChild(retryButton)

        retryButton.addEventListener('click',()=>{
            opsGrid.replaceChildren()
            devGrid.replaceChildren()
            for (let i = 0; i < 4; i++) {
                let skeleton = document.createElement("figure")
                skeleton.classList.add('shimmer')
                skeleton.style.border = '1px solid black'
                skeleton.style.height = '600px'
                devGrid.appendChild(skeleton)      
            }

            setTimeout(() => {
                teamFilter()
            }, 1000);
        })

        opsretryButton.addEventListener('click',()=>{
            console.log("ops retry button")
            opsGrid.replaceChildren()
            devGrid.replaceChildren()
            for (let i = 0; i < 4; i++) {
                let skeleton2 = document.createElement("figure")
                skeleton2.classList.add('shimmer')
                skeleton2.style.border = '1px solid black'
                skeleton2.style.height = '600px'
                opsGrid.appendChild(skeleton2)
            }

            setTimeout(() => {
                teamFilter()
            }, 1000);
        })

        return
    }



    users.forEach(user => user.department = department[Math.floor(Math.random() * 2)]);

    console.log(users)

    

    opsSection.classList.add('ops')
    devSection.classList.add('dev')

    opsSection.classList.add('section-resolver')
    devSection.classList.add('section-resolver')

    devSection.setAttribute("id","dev")
    opsSection.setAttribute("id","ops")


    devGrid.replaceChildren()
    opsGrid.replaceChildren()
    console.log(opsGrid)

    users.forEach(user =>{

        let figure = document.createElement("figure")
        let img = document.createElement("img")
        img.setAttribute("src", "https://picsum.photos/200")
        img.setAttribute("loading","lazy")
        let figcaption = document.createElement("figcaption")
        let h3 = document.createElement("h3");
        h3.innerText = user.name
        let p = document.createElement("p")
        p.innerText = user.address.street

        figcaption.appendChild(h3)
        figcaption.appendChild(p)
        
        figure.appendChild(img)
        figure.appendChild(figcaption)

        if(user.department === 'operations'){
            opsGrid.appendChild(figure)
        }else if(user.department === 'development'){
            devGrid.appendChild(figure)
        }
    })
}