import {FormValidator} from '../models/FormValidator.js'

export function FormValidatorFeature(){

    let rules = {
        name:{
            required:true,
            minLength:2
        },
        email:{
            required:true,
            pattern:'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
        },
        phone:{
            required:false,
            pattern: '^\\+?[0-9]+$'
        },
        messages:{
            required:true,
            minLength:20
        },
    }

    let form = document.querySelector(".service-form");
    let validatorInstance = new FormValidator(form,rules)
    
    document.querySelector(".submit-button").addEventListener('click',(e)=>{

        form.querySelectorAll(".error-span").forEach(errorspan =>{
            errorspan.innerText = ''
        })

        e.preventDefault()
        console.log(e.target.value)

        let submitButton = document.querySelector(".submit-button")
        submitButton.innerText = 'loading'

        
        
        console.log(form)
        console.log("e.pre")
        console.log(validatorInstance)
        
        const formdata = new FormData(form);
        console.log(formdata)
        for(let [key,value] of formdata){
            console.log(key,":",value)
            validatorInstance.validator(key,value)
        }

        

        setTimeout(()=>{
            let isSuccessShown = true
            submitButton.innerText = 'submit'
            form.querySelectorAll(".error-span").forEach(errorspan =>{
                console.log(errorspan.innerText.indexOf('Error') !== -1)
                if(errorspan.innerText.indexOf('Error') !== -1){
                    isSuccessShown = false
                }
            })
            if(isSuccessShown){
                document.querySelector('.gui-toast').style.display = "block"
            }
            // document.querySelector('.gui-toast').style.display = "block"
            setTimeout(()=>{
                    document.querySelector('.gui-toast').style.display = "none"
                    form.reset()
            },2500)
        },1500)
    })

    // document.querySelector("input").addEventListener('blur',(e)=>{
    //     let targetElement = e.target.getAttribute("name");
    //     let fieldRules = rules[targetElement]

    //     validatorInstance.validator(targetElement,e.target.value)
    // })
}