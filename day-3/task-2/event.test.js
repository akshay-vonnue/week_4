import {expect,it,vi,describe,afterAll, test} from 'vitest'
import { EventEmitter } from './event.js'
import { fetchJSON } from './fetchJSON.js'


let event = new EventEmitter()

describe("EventEmitter",()=>{
    it("test mock listeners",()=>{
        let eventListener = vi.fn((...args) => console.log('listener executing...',args[0]))
        event.on('click',eventListener)
        let eventListener2 = vi.fn((...args) => console.log(`listener executing...`,args[0]))
        event.on('click',eventListener2)

        event.emit('click','akshay')

        expect(eventListener).toHaveBeenCalledWith('akshay')
    })
})

describe("fetchData",()=>{
    const fetchSpy = vi.spyOn(global,'fetch')

    afterAll(()=>{
        fetchSpy.mockRestore()
    })

    it("SUCCESS",async()=>{
        const mockData = {
            id:1,
            name:'akshay'
        }

        fetchSpy.mockResolvedValueOnce({
            ok:true,
            status:200,
            json:async() => mockData
        })

        const result = await fetchJSON('https://jsonplaceholder.typicode.com/todos/1')

        expect(fetchSpy).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/todos/1')
        expect(result).toEqual(mockData)
    })

    it('ERROR',async()=>{
        const mockData = {
            id:1,
            name:'anjal'
        }

        fetchSpy.mockResolvedValueOnce({
            ok:false,
            status:404,
            json:async()=> mockData
        })

        const result =  await fetchJSON('https://jsonplaceholder.typicode.com/todos/1')
        console.log(result)

        expect(fetchSpy).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/todos/1')
        expect(result).toEqual(mockData)
    })

    it("NETWORK",async()=>{
        // vi.spyOn(global, "fetch").mockRejectedValue(new Error('network error'))
        fetchSpy.mockRejectedValue(new Error('network error'))

    const result =  fetchJSON("https://jsonplaceholder.typicode.com/todos/1")
        // expect(fetchJSON('https://jsonplaceholder.typicode.com/todos/1')).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/todos/1')
    //    await  expect(fetchJSON("https://jsonplaceholder.typicode.com/todos/1")).rejects.toThrow(new Error('network error'))       
          await expect(()=>  result).rejects.toThrow(new Error('network error'))       
    })
})

describe("RETRY IMPLEMENTATION",()=>{
    it("retry",async()=>{
        const mockFn = vi.fn()
    
        mockFn.mockImplementationOnce(()=> Promise.reject(new Error('request failed')))
        mockFn.mockImplementationOnce(()=> Promise.resolve("response"))

        await expect(mockFn()).rejects.toThrow('request failed')
        await expect(mockFn()).resolves.toBe("response")
    })
})