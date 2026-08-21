import { describe, expect, it, vi, beforeEach } from 'vitest'
import { JSDOM } from 'jsdom';

describe("test form for assert error and validate", () => { 
    let dom;
    let form;
    let input;
    let errorEl;
    let validator;
    let document;

    beforeEach(() => {
        dom = new JSDOM(`
            <form>
                <input type="text"/>
                <span id="error" style="display:none;" class="error" ></span>
                <button >validate</button>
            </form>
            `)
        
        document = dom.window.document
        
        input = document.querySelector('input')
        errorEl = document.querySelector('#error')

        validator = {
            validate() {
                if (!input.value) {
                    errorEl.textContent = "required field"
                    errorEl.style.display = "block"
                    return false;
                } else {
                    errorEl.textContent = ""
                    errorEl.style.display = "none"
                    return true;
                }
            }
        }    
    }) 

    it("testing validator", () => {
        input.value = ''
        let isValid = validator.validate()

        expect(isValid).toBeFalsy()

        input.value = 'akshay';
        isValid = validator.validate()
        expect(isValid).toBeTruthy()
    })

})

describe("accordion validator", () => {
    let header;
    let input;
    let dom;
    let panel;
    let document;

    beforeEach(() => {
        dom = new JSDOM(`
            <div class="accordion">
                <input type="checkbox" id="checkbox1" aria-expanded="false"  class="checkbox"/>
                <label for="checkbox1" id="header">click here </label>
                <div class="detail">
                    <p>this is the description</p>
                </div>
            </div>
        `)

        document = dom.window.document;

        header = document.querySelector("#header")
        input = document.querySelector('#checkbox1')
        panel = document.querySelector('.detail')

        header.addEventListener("click", () => {
            if (input.getAttribute('aria-expanded') === 'false') {
                input.setAttribute('aria-expanded', 'true')
                panel.classList.add('open')
            } else {
                input.setAttribute('aria-expanded', 'false')
                panel.classList.remove('open')
            }
        })
        
    }) 

    it("is header open", () => {
        expect(input.getAttribute('aria-expanded')).toBe('false')
        expect(panel.classList.contains('open')).toBe(false)

        header.click()

        expect(input.getAttribute('aria-expanded')).toBe('true')
        expect(panel.classList.contains('open')).toBe(true)

        header.click()

        expect(input.getAttribute('aria-expanded')).toBe('false')
        expect(panel.classList.contains('open')).toBe(false)
    })

})


describe("hamburger-menu", () => {
    let hamButton;
    let drawer;
    let dom;
    let document;

    beforeEach(() => {
        dom = new JSDOM(`
            <button>menu</button>
            <div class="drawer"></div>
        `)

        document = dom.window.document;

        hamButton = document.querySelector("button")
        drawer = document.querySelector(".drawer")

        hamButton.addEventListener('click', () => {
            if (drawer.classList.contains('open')) {
                drawer.classList.remove('open')
            } else {
                drawer.classList.add('open')
            }
        })

    })

})