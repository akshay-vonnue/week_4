import { debounce, fetchJSON } from "../utils.js";

export async function searchPost(){

    console.log("searchPost loaded")

    let url = `https://jsonplaceholder.typicode.com/posts`;
    let posts = await fetchJSON(url)
    let postDisplaySection = document.querySelector('.posts-display-section');
    let shimmer = document.createElement("div")
    shimmer.classList.add('posts-skeleton')
    shimmer.classList.add('shimmer')


    console.log(posts.length)
    if(posts.length === undefined){
        console.log("not posts")
        let retryButton = document.createElement("button")
        retryButton.textContent = 'retry'

        postDisplaySection.replaceChildren()
        postDisplaySection.appendChild(retryButton)

        retryButton.addEventListener('click',()=>{
            postDisplaySection.replaceChildren()
            postDisplaySection.appendChild(shimmer)
            setTimeout(()=>{
                searchPost()
            },1000)
        })
        return
    }
    
    let category = ['enginnering','marketing','finance']
    
    posts.forEach(post => {
        post.category = category[Math.floor(Math.random() * 3)]
    })
    
    renderPost(posts)
    
    console.log(posts)
    
    
    document.querySelector('.post-search').addEventListener('input',()=>{
        inputChangeHandle(posts)
    })

    document.querySelector('.category').addEventListener('input',()=>{
        inputChangeHandle(posts)
    })
}

function inputChangeHandle(posts){
    debounce(async()=>{
        
        let postDisplaySection = document.querySelector('.posts-display-section');
        postDisplaySection.replaceChildren()
        
        let filter = document.querySelector(".post-search").value;
        
        let matchingServicePost = posts.filter((post) => post.title.indexOf(filter) !== -1)
        console.log(matchingServicePost)
        
        matchingServicePost.forEach(post => {
            let categorySelected = document.querySelector(".category").value;
            if(post.category === categorySelected){
                console.log(post)
                let p = document.createElement("p")
                p.innerText = post.title
                p.classList.add('post')
                postDisplaySection.appendChild(p)
            }
            
        });
    },1500)
}


function renderPost(posts){
    let postDisplaySection = document.querySelector('.posts-display-section');
    postDisplaySection.replaceChildren()

    posts.forEach(post => {
        let p = document.createElement("p")
        p.innerText = post.title
        p.classList.add('post')
        postDisplaySection.appendChild(p)
    });
}