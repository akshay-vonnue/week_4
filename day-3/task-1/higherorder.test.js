import {test,expect, describe, it, expectTypeOf} from 'vitest'
import { compose, curry, partial, pipe,sum } from './higherorder.js'

let double = (x) => x * 2
let addOne = (x) => x + 1

function sumOfPartial(a,b,c){
    return a+b+c
}

describe("pipe",()=>{
    it("pipe:success",()=>{
        expect(pipe(double,addOne)(5)).toBe(11)
    })

    it('pipe: edge-case', () => {
        expect(() => pipe()(5)).toThrow('error a function is required');
    });

    it("pipe:error",()=>{
        expect(()=> pipe(double,addOne)(5)).not.toBe(12)
    })
})

describe("compose",()=>{
    it("compose:success",()=>{
        expect(compose(double,addOne)(5)).toBe(12)
    })

    it("compose:edge-case",()=>{
        expect(()=>compose()(5)).toThrow('error a function is required')
    })

    it("compose:error",()=>{
        expect(compose(double,addOne)(5)).not.toBe(11)
    })
})

describe("curry",()=>{
    it("curry:success",()=>{
        expect(curry(sum)(1,2,3)).toBe(6)
    })
    it("curry:edge-case",()=>{
        expect(curry(sum)()).toBeFalsy()
    })
    it("curry:error",()=>{
        expect(()=> curry(sum)(1)).toThrow('atleast two arguments are required')
    })
})

describe("partial",()=>{
    let add2PartialFn = partial(sumOfPartial,2.0)
    let add1PartialFn = partial(sumOfPartial)

    it('partial:success',()=>{
        expect(add2PartialFn(3.0,6.0)).toBeCloseTo(11,5)
    })
    it("partial:edge-case",()=>{
        expect(add2PartialFn()).toBeNaN()
    })
    it("partial:error",()=>{
        expect(add2PartialFn()).not.toBe(2)
    })
    it("partial:length equals 0",()=>{
        expect(add1PartialFn()).toBe(0)
    })

})