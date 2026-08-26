// https://dev.to/zaklaughton/the-only-3-steps-you-need-to-mock-an-api-call-in-jest-39mb

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchWeather } from "./weather";

describe("testing weather", () => {
    
    beforeEach(() => {
        vi.mock('./weather')
    })

    afterEach(() => {
        //  when calling mock or spyOn the actual implementation of the module is rewritten with mock values and after
        // testing all the modules that were mocked are restored to their original implementation.
        vi.restoreAllMocks()
    })

    it("testing is weather called with the correct url", () => {
        fetchWeather.mockResolvedValue({
            id: 1,
            place:'bathery'
        })

        fetchWeather('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m&current=temperature_2m,weather_code,wind_speed_10m')
        
        expect(fetchWeather).toHaveBeenLastCalledWith('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m&current=temperature_2m,weather_code,wind_speed_10m')
    })

})