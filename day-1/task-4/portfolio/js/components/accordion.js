export function accordionFeature(){
    console.log("executing accordion");

    const InputBoxes = document.querySelectorAll(".checkbox");

    InputBoxes.forEach((item,index) =>{
        item.addEventListener('click',(e)=>{
            console.log("duhsuhdkshfks")
            const description = e.target.closest("div").querySelector("div")
            if(item.checked){
                description.classList.add('expand-accordion')
                for(let i=0;i<InputBoxes.length;i++){
                if(i == index){
                    continue;
                }
                InputBoxes[i].checked = false
                InputBoxes[i].closest("div").querySelector("div").classList.remove('expand-accordion')
                }
                sessionStorage.setItem("accordion-state",index)
            }else{
                description.classList.remove('expand-accordion')
            }
        })
    })

    let index = -1;
    document.addEventListener('keydown',(e)=>{
        if(e.key === "ArrowDown"){
            index++;
        }else if (e.key === "ArrowUp"){
            index--;
        }else if(e.key === "Home"){
            index=0
        }else if(e.key === "End"){
            index = InputBoxes.length-1
        }

        if(index >= InputBoxes.length - 1){
            index = InputBoxes.length-1
        }else if(index <= 0 ){
            index =0;
        }

        if(e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "End" || e.key === "Home"){
            InputBoxes[index].focus()
        }

        if(e.key === "Enter" || e.key === " "){
            InputBoxes[index].checked = !InputBoxes[index].checked
            // const para = InputBoxes[index].closest("div").querySelector("div")
            if(InputBoxes[index].checked){
                InputBoxes[index].closest("div").querySelector("div").classList.add('expand-accordion')
            }else{
                InputBoxes[index].closest("div").querySelector("div").classList.remove('expand-accordion')
            }

            for(let i=0;i<InputBoxes.length;i++){
                if(i == index){
                    continue;
                }
                InputBoxes[i].checked = false
                InputBoxes[i].closest("div").querySelector("div").classList.remove('expand-accordion')
            }
            sessionStorage.setItem("accordion-state",index)
        }
    })
}