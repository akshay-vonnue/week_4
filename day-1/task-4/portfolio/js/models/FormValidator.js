export class FormValidator{
    constructor(form,rules){
        this.form = form,
        this.rules = rules
    }

    validator = (key,value)=>{
        console.log('inside validator')
        let fieldRules = this.rules[key]
        console.log("rulesof",key)
        this.validate(fieldRules,value,key)
    }

    validate(rules,inputValue,input){
        for(let [rule,value] of Object.entries(rules)){
            switch(rule){
                case 'required':
                    if(!inputValue){
                        console.log("inputvalue error")
                        this.showErrorMessage(input,` Error:${input} is required`)
                        return
                    }
                    break;
                case 'minLength':
                    if(inputValue.length < value){
                        console.log("minlength not matched")
                        this.showErrorMessage(input,`Error:${input} should be atleast ${value}`)
                        return
                    }
                    break;
                case 'pattern':
                    if(!inputValue.match(new RegExp(value))){
                        console.log("pattern invalid",value,inputValue)
                        this.showErrorMessage(input,`Error:invalid format`)
                        return
                    }else{
                        console.log('pattern valid',value,inputValue)
                    }
                    break;
                default:
                    console.log("default error")
                    break;
            }
        }
    }

    showErrorMessage(input,errorMessage){
        console.log(input,":",errorMessage)
         document.querySelector(`.${input}`).innerText = errorMessage
    }
}