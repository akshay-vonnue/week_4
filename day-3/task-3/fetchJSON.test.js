import { describe, it ,vi,expect} from 'vitest'
import { fetchJSON ,HttpError} from './fetchJSON';

describe("fetchAsync test", async() => {
    const fetchSpy = vi.spyOn(global,'fetch')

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

        expect(result).toEqual(mockData)
    })

    it("network error", async() => {
        fetchSpy.mockRejectedValue(new HttpError(404,'http error'))

        const result = fetchJSON('')
        await expect(()=>result).rejects.toBeInstanceOf(HttpError)
    })
})