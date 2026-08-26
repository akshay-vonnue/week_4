import { describe, it, expect, vi ,beforeEach, afterEach } from 'vitest'
import { debounce, memoize } from './debounce.js'

describe("debounce", () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it("testing function called only once in 10 calls", () => {
        let callback = vi.fn()
        let delay = 2000
        let debounceFn = debounce(callback, delay)
        
        for (let i = 0; i < 10; i++){
            debounceFn()
        }

        expect(callback).not.toHaveBeenCalled()

        vi.advanceTimersByTime(delay)

        expect(callback).toHaveBeenCalledTimes(1)
    })
})

describe("memoize", () => {
    it("testing memoize", () => {
        let callback = vi.fn()
        let memoizedFn = memoize(callback)

        memoizedFn(1, 2)
        memoizedFn(1, 2)
        
        expect(callback).toHaveBeenCalledTimes(1)

        memoizedFn(1, 3)
        expect(callback).toHaveBeenCalledTimes(2)
    })
})

describe("AbortController", () => {

    let controller = new AbortController()
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it("Abort check", async() => {
        let controller = new AbortController()

        let result = fetch('https://jsonplaceholder.typicode.com/todos/1', {
            signal:controller.signal
        })

        setTimeout(() => {
            controller.abort()
        }, 100)
        
        vi.advanceTimersByTime(100)

        await expect(result).rejects.toMatchObject({
            name:'AbortError'
        })
    })
})