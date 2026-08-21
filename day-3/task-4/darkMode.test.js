import { describe, vi, it, expect, expectFailure,beforeEach } from "vitest";
import { init } from "./darkMode.js";

describe("darkMode test", () => {
    beforeEach(() => {
        document.body.innerHTML = '<div id="app"></div>';
    })

    it("test", () => {
        let darkModeSpy = vi.spyOn(Storage.prototype, 'getItem').mockReturnValue("dark")

        init()

        expect(darkModeSpy).toHaveBeenCalledWith('theme');
    })
})