import {test,expect, describe, it} from 'vitest'
import { chunk, groupBy, zip } from './array.js'

describe("chunk",()=>{
    test('chunk:success',()=>{
        expect(chunk([1,2,3,4,5,6,7,8,9,10],2)).toEqual([[1,2],[3,4],[5,6],[7,8],[9,10]])
    })
    test('chunk:edge-case',()=>{
        expect(chunk([],1)).toBeUndefined()
    })
    test('chunk:error',()=>{
        expect(()=> chunk([2],0)).toThrow('chunking size should be greater than one')
    })
})

describe("zip",()=>{
    it("zip:success",()=>{
        expect(zip([1,2,3],['a','b','c'])).toHaveLength(3)
    })
    it("zip:edge-case",()=>{
        expect(()=>zip([],[])).toThrow('array length should not be zero')
    })
    it("zip:error",()=>{
        expect(zip([1,2,3],['a','b','c'])).not.toBe([['a',1],['b',2],['c',3]])
    })
    it('zip:edge-case-inclusion', () => {
        const result = zip([1, 2, 3], ['a', 'b', 'c']);
        expect(result).toContainEqual([1, 'a']);
    });
})

describe("groupBy",()=>{
    let electronics = [
        {
            make:'apple',
            model:'iphone17',
            price:78000
        },
        {
            make:'xiaomi',
            model:'redmi',
            price:22000
        },
        {
            make:'xiaomi',
            model:'redmi',
            price:50000
        },
        {
            make:'apple',
            model:'iphone 18 pro',
            price:78000
        },
    ]

    let groupByFn = function(r,a){
        r[a.make] = r[a.make] || []
        r[a.make].push(a)
        return r
    }

    it("groupBy:success",()=>{
        expect(groupBy(electronics,groupByFn)).toEqual({
            apple: [
              { make: 'apple', model: 'iphone17', price: 78000 },
              { make: 'apple', model: 'iphone 18 pro', price: 78000 }
            ],
            xiaomi: [
              { make: 'xiaomi', model: 'redmi', price: 22000 },
              { make: 'xiaomi', model: 'redmi', price: 50000 }
            ]
        })
    })

    it("groupBy:edge-case",()=>{
        expect(()=>groupBy([],groupByFn)).toThrow('array size should be greater than 0')
    })
})