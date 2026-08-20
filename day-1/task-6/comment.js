class Blog{
    constructor(title,content,time,name,link){
        this.title = title
        this.content = content
        this.time = time
        this.name = name
        this.link = link
        this.comments = []
    }

    id = 0

    getId(obj){
        let max = -1

        function traverse(listofcomments){
            for(const item of listofcomments){
                max = Math.max(max,item.id)
                traverse(item.thread)
            }
        }

        traverse(obj)

        return max+1
    }

    findComment(comments,id){
        for(const comment of comments){
            if(comment.id ==  id){
                return comment
            }
        }

    }

    addComment(username,comment){
        this.comments.push({
            id: this.getId(this.comments),
            username,
            comment,
            vote:0,
            thread:[]
        })
    }

    addReplyToComment(commentId,name,reply){
        // find comment Object index
        let commentObject = this.comments.find((item)=> item.id === commentId)
        let commentObjIndex = this.comments.indexOf(commentObject)

        this.comments[commentObjIndex].thread.push({
            id: this.getId(this.comments[commentObjIndex].thread),
            replyContent: reply,
            name,
            nested_reply:[]
        })
    }

    addReplyToReply(commentId,name,replyId,reply){

        // let commentIndex;
        // let replyIndex;

        // let commentObject = this.comments.find((item)=> item.id === commentId)
        // let commentObjIndex = this.comments.indexOf(commentObject)

        function targetReplyList(replyId){

        }

        this.comments.forEach((comment)=>{
            comment.thread.forEach((threadList)=>{
                if(threadList.id === replyId){
                    threadList.nested_reply.push({
                    id:this.getId(threadList.nested_reply),
                    replyContent:reply,
                    name,
                    nested_reply:[]
                })}
            })
        })
    }
}


let blog_1 = new Blog("article 1","Miracle of miracles, I did pilates again this morning.it burns and it's hard. but it's so satisfying afterwards and I think that satisfaction (and the mood boost it gives) that keeps me going. I worked all day and sat in front of my laptop for 8hours,then fell into scrolling social media too much againafterwards it always leaves me comparing myself to moreglamorous feeds.","20 December 1914 - 08:30:45","jane doe","https://a.com")
let blog_2 = new Blog("article 2","Miracle of miracles, I did pilates again this morning.it burns and it's hard. but it's so satisfying afterwards and I think that satisfaction (and the mood boost it gives) that keeps me going. I worked all day and sat in front of my laptop for 8hours,then fell into scrolling social media too much againafterwards it always leaves me comparing myself to moreglamorous feeds.","20 December 1914 - 08:30:45","jane doe","https://a.com")
let blog_3 = new Blog("article 3","Miracle of miracles, I did pilates again this morning.it burns and it's hard. but it's so satisfying afterwards and I think that satisfaction (and the mood boost it gives) that keeps me going. I worked all day and sat in front of my laptop for 8hours,then fell into scrolling social media too much againafterwards it always leaves me comparing myself to moreglamorous feeds.","20 December 1914 - 08:30:45","jane doe","https://a.com")

let blogs = [blog_1,blog_2,blog_3]

// blog_1.addComment("","hi there")
// blog_1.addReplyToComment(0,"","wow")


let articleSection = document.querySelector(".articlesection")

function render(){
    articleSection.replaceChildren()
    blogs.forEach((blog)=>{
    let article = document.createElement("article");
    let section = document.createElement("section");
    let h2 = document.createElement("h2");
    let time = document.createElement("time")
    let small = document.createElement("small")
    let p = document.createElement("p")
    let footer = document.createElement("footer")
    let footerP = document.createElement("p")
    let footerSpan = document.createElement("span")
    let footerA = document.createElement("a")

    footerA.innerHTML = "Market"
    footerA.setAttribute("href",blog.link)
    footerSpan.innerText = blog.name + ` :`
    footerP.appendChild(footerSpan)
    footerP.appendChild(footerA)

    footer.appendChild(footerP)

    h2.innerText = blog.title
    small.innerText = blog.time
    time.appendChild(small)
    p.innerText = blog.content

    let commentInput = document.createElement("input");
    let commentPostButton = document.createElement("button");
    commentPostButton.innerText="post"

    let comment = document.createElement("div")
    let commentInputSection = document.createElement("div")
    commentInputSection.appendChild(commentInput)
    commentInputSection.appendChild(commentPostButton)
    comment.appendChild(commentInputSection)

    section.appendChild(h2)
    section.appendChild(time)
    section.appendChild(p)
    section.appendChild(footer)

    let replySection = document.createElement("div")
    replySection.classList.add('reply-section')
    let isReplyPresent = false;

    for(let comment of blog.comments){
        console.log(comment)

        let commentDisplaySection = document.createElement('div')
        commentDisplaySection.classList.add("commentDisplay")

        let commentWrapper = document.createElement("div")
        commentWrapper.classList.add('comment-section')

        let innerDiv = document.createElement('div')
        innerDiv.classList.add('comment-header')

        let commentDisplaySpan = document.createElement("span")
        commentDisplaySpan.innerText = comment.comment
        innerDiv.appendChild(commentDisplaySpan)

        let replyToCommentSection = document.createElement("div");
        replyToCommentSection.classList.add('reply-to-comment')
        

        let replyToCommentInput = document.createElement("input");
        let commentDisplayReplyButton = document.createElement("button")
        commentDisplayReplyButton.innerText = "reply"

        commentDisplayReplyButton.addEventListener("click",()=>{            
            blog.addReplyToComment(comment.id,"",replyToCommentInput.value)
            render()
            console.log(blog)
        })

        replyToCommentSection.appendChild(replyToCommentInput)
        replyToCommentSection.appendChild(commentDisplayReplyButton)

        
        innerDiv.appendChild(replyToCommentSection)


        let commentLikeCount = document.createElement("div")
        commentLikeCount.innerText = comment.vote
        
        
        
        commentWrapper.appendChild(innerDiv)
        commentWrapper.appendChild(commentLikeCount)

        commentDisplaySection.append(commentWrapper)

        function render_threads(threadlist,parent){
            for(let replyThread of threadlist ){
                isReplyPresent = true
                console.log(replyThread)
                console.log(threadlist)
                let parentReplySpan = document.createElement("span")
                if(parent.comment){
                    parentReplySpan.innerText = '@' + parent.comment + " " + replyThread.replyContent
                }

                if(parent.replyContent){
                    parentReplySpan.innerText = '@' + parent.replyContent + " " + replyThread.replyContent
                }
                // parentReplySpan.innerText =  parent.content + replyThread.replyContent
                let parentReplyButton = document.createElement("button");
                parentReplyButton.innerText = "reply"
                let replySectionDiv = document.createElement("div")
                let replySectionInput = document.createElement("input")

                replySectionDiv.appendChild(replySectionInput)
                replySectionDiv.appendChild(parentReplyButton)

                parentReplyButton.addEventListener('click',()=>{
                    console.log('clicked')
                    console.log(blog)
                    blog.addReplyToReply(comment.id,"",replyThread.id,replySectionInput.value)
                    render()
                })

                replySection.appendChild(parentReplySpan)
                replySection.appendChild(replySectionDiv)
                if(replyThread.nested_reply.length != 0){
                    render_threads(replyThread.nested_reply,replyThread)
                }
            }    
        }

        render_threads(comment.thread,comment)

        section.appendChild(commentDisplaySection)
    }

    // threads
    if(isReplyPresent){
        section.appendChild(replySection)
    }

    section.appendChild(comment)

    // let nameInput = document.createElement("input")

    commentPostButton.addEventListener('click',(e)=>{
        blog.addComment("",commentInput.value)
        render()
        console.log(blog)
    })

    article.appendChild(section)
    
    article.setAttribute("aria-label","article-1")
    article.setAttribute("id","article-1")
    articleSection.appendChild(article)
})
}

render()


// console.log(blog_1)

// blog_1.addComment("akshay","the spelling is peacock")

// console.log(blog_1)

// blog_1.addReplyToComment(0,"delwin","yes your are right it is not pea cock")

// console.log(blog_1)

// blog_1.addReplyToReply(0,"anjal",0,"i love peacock")

// console.log(blog_1)


// animation blog

setTimeout(()=>{
    let blog = new Blog("article 4","Miracle of miracles, I did pilates again this morning.it burns and it's hard. but it's so satisfying afterwards and I think that satisfaction (and the mood boost it gives) that keeps me going. I worked all day and sat in front of my laptop for 8hours,then fell into scrolling social media too much againafterwards it always leaves me comparing myself to moreglamorous feeds.","20 December 1914 - 08:30:45","jane doe","https://a.com")

    let article = document.createElement("article");
    // article.classList.add('article-animation')
    let section = document.createElement("section");
    let h2 = document.createElement("h2");
    let time = document.createElement("time")
    let small = document.createElement("small")
    let p = document.createElement("p")
    let footer = document.createElement("footer")
    let footerP = document.createElement("p")
    let footerSpan = document.createElement("span")
    let footerA = document.createElement("a")
    footerA.innerHTML = "Market"
    footerA.setAttribute("href",blog.link)
    footerSpan.innerText = blog.name + ` :`
    footerP.appendChild(footerSpan)
    footerP.appendChild(footerA)
    footer.appendChild(footerP)
    h2.innerText = blog.title
    small.innerText = blog.time
    time.appendChild(small)
    p.innerText = blog.content
    let commentInput = document.createElement("input");
    let commentPostButton = document.createElement("button");
    commentPostButton.innerText="post"
    let comment = document.createElement("div")
    let commentInputSection = document.createElement("div")
    commentInputSection.appendChild(commentInput)
    commentInputSection.appendChild(commentPostButton)
    comment.appendChild(commentInputSection)
    section.appendChild(h2)
    section.appendChild(time)
    section.appendChild(p)
    section.appendChild(footer)
    let replySection = document.createElement("div")
    replySection.classList.add('reply-section')
    let isReplyPresent = false;
    for(let comment of blog.comments){
        console.log(comment)
        let commentDisplaySection = document.createElement('div')
        commentDisplaySection.classList.add("commentDisplay")
        let commentWrapper = document.createElement("div")
        commentWrapper.classList.add('comment-section')
        let innerDiv = document.createElement('div')
        innerDiv.classList.add('comment-header')
        let commentDisplaySpan = document.createElement("span")
        commentDisplaySpan.innerText = comment.comment
        innerDiv.appendChild(commentDisplaySpan)
        let replyToCommentSection = document.createElement("div");
        replyToCommentSection.classList.add('reply-to-comment')

        let replyToCommentInput = document.createElement("input");
        let commentDisplayReplyButton = document.createElement("button")
        commentDisplayReplyButton.innerText = "reply"
        commentDisplayReplyButton.addEventListener("click",()=>{            
            blog.addReplyToComment(comment.id,"",replyToCommentInput.value)
            render()
            console.log(blog)
        })
        replyToCommentSection.appendChild(replyToCommentInput)
        replyToCommentSection.appendChild(commentDisplayReplyButton)

        innerDiv.appendChild(replyToCommentSection)
        let commentLikeCount = document.createElement("div")
        commentLikeCount.innerText = comment.vote



        commentWrapper.appendChild(innerDiv)
        commentWrapper.appendChild(commentLikeCount)
        commentDisplaySection.append(commentWrapper)
        function render_threads(threadlist,parent){
            for(let replyThread of threadlist ){
                isReplyPresent = true
                console.log(replyThread)
                console.log(threadlist)
                let parentReplySpan = document.createElement("span")
                if(parent.comment){
                    parentReplySpan.innerText = '@' + parent.comment + " " + replyThread.replyContent
                }
                if(parent.replyContent){
                    parentReplySpan.innerText = '@' + parent.replyContent + " " + replyThread.replyContent
                }
                // parentReplySpan.innerText =  parent.content + replyThread.replyContent
                let parentReplyButton = document.createElement("button");
                parentReplyButton.innerText = "reply"
                let replySectionDiv = document.createElement("div")
                let replySectionInput = document.createElement("input")
                replySectionDiv.appendChild(replySectionInput)
                replySectionDiv.appendChild(parentReplyButton)
                parentReplyButton.addEventListener('click',()=>{
                    console.log('clicked')
                    console.log(blog)
                    blog.addReplyToReply(comment.id,"",replyThread.id,replySectionInput.value)
                    render()
                })
                replySection.appendChild(parentReplySpan)
                replySection.appendChild(replySectionDiv)
                if(replyThread.nested_reply.length != 0){
                    render_threads(replyThread.nested_reply,replyThread)
                }
            }    
        }
        render_threads(comment.thread,comment)
        section.appendChild(commentDisplaySection)
    }
    // threads
    if(isReplyPresent){
        section.appendChild(replySection)
    }
    section.appendChild(comment)
    // let nameInput = document.createElement("input")
    commentPostButton.addEventListener('click',(e)=>{
        blog.addComment("",commentInput.value)
        render()
        console.log(blog)
    })
    article.appendChild(section)

    article.setAttribute("aria-label","article-1")
    article.setAttribute("id","article-new")
    articleSection.appendChild(article)
},2000)


// mutation observer

let overlaySection = document.querySelector(".sidebar")
console.log("overlay:",overlaySection)

let changesMutationObserver = new MutationObserver((entries)=>{
    console.log("hi")
    entries.forEach(entry =>{
        console.log(entry)
        if(entry.target.nodeName !== 'ASIDE'){
            let div = document.createElement("div")
            if(entry.type == 'attributes'){
                const attrName = entry.attributeName
                const attrValue = entry.target.getAttribute(attrName)

                div.innerText = `added ${attrName} = ${attrValue} to ${entry.target.nodeName.toLocaleLowerCase()}`
            }
            if(entry.type == 'childList'){
                entry.addedNodes.forEach(node => div.innerText = `added ${node.nodeName.toLocaleLowerCase()}`)
                entry.removedNodes.forEach(node => div.innerText += `and removed ${node.nodeName.toLocaleLowerCase()}`)
            }
            overlaySection.appendChild(div)
        }
    })
})

let body = document.querySelector('body')

changesMutationObserver.observe(body,{
    attributes:true,
    childList:true,
    subtree:true,
    attributeFilter:[`class`,`id`]
})

let articleContainer = document.querySelector(".articlesection")

let blogIntersectionObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry =>{
        if(entry.isIntersecting){
            entry.target.classList.add(`article-animation`)
            document.querySelector('body').classList.add("this-class")
            blogIntersectionObserver.disconnect(entry.target)
        }
    })
})

let blogMutationObserver = new MutationObserver((entries)=>{
    entries.forEach(entry =>{
        console.log(entry)
        console.log(entry.addedNodes[0].id)
        
        blogIntersectionObserver.observe(document.getElementById(entry.addedNodes[0].id))
    })
})

blogMutationObserver.observe(articleContainer,{
    childList:true,
    attributes:true
})


