let double = (x) => x * 2
let addOne = (x) => x + 1

//############ pipe ############

export let pipe = (...fns) => {
    return val => {
        if (fns.length === 0) throw new Error("error a function is required");
        return fns.reduce((prev, fn) => fn(prev), val);
    };
}


console.log("pipe:",pipe(double,addOne)(5) === 11) 
// console.log("pipe:",pipe(double,addOne)(6) === 13)
// console.log("pipe:",pipe(double,addOne)(7) === 15)

//############ compose ############

export let compose = (...fns) => {
    return val => {
        if(fns.length === 0) throw new Error('error a function is required');
        return fns.reduceRight((prev,fn) => fn(prev),val)
    }
}

// console.log("compose:",compose(double,addOne)(5))
// console.log("compose:",compose(double,addOne)(6))
// console.log("compose:",compose(double,addOne)(7))

// //############ curry ############

export function sum(a,b,c){
    return a + b + c
}

export function curry(fn){
    return function(...args){
        if (args.length === 0) return 0
        if(args.length === 1) throw new Error('atleast two arguments are required')
        return fn.apply(this,args)
    }
}

// console.log("curry:",curry(sum)(1,2,3))
// console.log("curry:",curry(sum)(4,5,6))
// console.log("curry:",curry(sum)(7,8,9))

// ####### partial ########

export function partial(fn,...partialArgs){
    return function(...newArgs){
        if(partialArgs.length === 0 && newArgs.length === 0) return 0
        return fn(...partialArgs,...newArgs)
    }
}

function sumOfPartial(a,b,c){
    return a+b+c
}

let partialFunction = partial(sumOfPartial,2)

console.log(partialFunction(3,6))


