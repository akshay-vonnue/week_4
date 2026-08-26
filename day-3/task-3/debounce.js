export function debounce(func, delay) {
    let timeout;

    return function (...args) {
        clearTimeout(timeout)

        timeout = setTimeout(() => {
            func.apply(this,args)
        },delay)
    }
}

export function memoize(fn) {
    let cache = new Map()

    return (...args)=>{
        
        const key = JSON.stringify(args)
        if(cache.has(key)) return cache.get(key)

        const result = fn.apply(this,args)
        cache.set(key, result);
        return result
    } 
}

// function sum(a, b) {
//     console.log(a + b)
//     return a+b
// }

// let memoizedSum = memoize(sum)

// console.time("start")
// memoizedSum(1, 2)
// console.timeEnd("start")

// console.time("timer")
// memoizedSum(1, 2)
// console.timeEnd("timer")
