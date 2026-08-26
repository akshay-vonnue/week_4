export async function fetchJSON(url){

    try {

        let response = await fetch(url)
        let data = await response.json()
        return data;

    } catch (error) {
        console.log('something went wrong while fetching...',error)
    }
}

let timer;

export function debounce(fn,time){
    console.log("debounce called")

    clearTimeout(timer)

    timer = setTimeout(fn,time) 

}