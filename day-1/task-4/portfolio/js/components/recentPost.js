import { fetchJSON } from "../utils.js";

export async function recentPost(){

    let postSkeleton = document.querySelectorAll(".shimmer")
    

    let url = `https://jsonplaceholder.typicode.com/posts`

    let posts = await fetchJSON(url)
    let recentPostSection = document.querySelector(".recent-post-section")

    console.log(posts.length)

    if(posts.length !== undefined){
        console.log('inside posts')

        postSkeleton.forEach(skeleton =>{
            skeleton.style.display = 'none'
        })

        console.log(posts)


        for (let i = 0; i < 3; i++) {
            let div = document.createElement("div")
            div.classList.add('recent-post')
            let title = document.createElement("div")
            title.innerText = posts[i].title
            let body =document.createElement("div")      
            body.innerText = posts[i].body

            div.appendChild(title)
            div.appendChild(body)

            if(i === 2){
                let lastdiv = document.createElement("div")
                lastdiv.classList.add('last-post')
                lastdiv.appendChild(div)
                recentPostSection.appendChild(lastdiv)
            }else{
                recentPostSection.appendChild(div)
            }
        }
    }else{
        console.log('outside posts')
        let refetchPostsButton = document.createElement("button")
        refetchPostsButton.innerText = "retry"
        recentPostSection.appendChild(refetchPostsButton)

        refetchPostsButton.addEventListener('click',()=>{
            recentPost()

            recentPostSection.removeChild(refetchPostsButton)
        })
    }

}