let double = (x) => x * 2
let addOne = (x) => x + 1

//############ pipe ############

let pipe = (...fns) => val => fns.reduce((prev,fn) => fn(prev),
val);

console.log("pipe:",pipe(double,addOne)(5) === 11) 
console.log("pipe:",pipe(double,addOne)(6) === 13)
console.log("pipe:",pipe(double,addOne)(7) === 15)

//############ compose ############

let compose = (...fns) => val => fns.reduceRight((prev,fn) => fn(prev),
val)

console.log("compose:",compose(double,addOne)(5))
console.log("compose:",compose(double,addOne)(6))
console.log("compose:",compose(double,addOne)(7))

// //############ curry ############

function sum(a,b,c){
    return a + b + c
}

function curry(fn){
    return function(...args){
        return fn.apply(this,args)
    }
}

console.log("curry:",curry(sum)(1,2,3))
console.log("curry:",curry(sum)(4,5,6))
console.log("curry:",curry(sum)(7,8,9))

// ####### partial ########

function partial(fn,...partialArgs){
    return function(...newArgs){
        return fn(...partialArgs,...newArgs)
    }
}

function sumOfPartial(a,b,c){
    return a+b+c
}

let partialFunction = partial(sumOfPartial,2)

console.log(partialFunction(3,6))
console.log(partialFunction(10,10))
console.log(partialFunction(30,30))


