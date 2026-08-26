export async function fetchWeather(url){
        console.log("2")
    // console.log("ommm", cityname)
    try{

        const response = await fetch(url)
        const data = await response.json()
        // console.log(data)
        // setSessionCache(data.current.temperature_2m,data.current.wind_speed_10m,data.current.weather_code,cityname)

        // renderWeatherData({
        //     temp:data.current.temperature_2m,
        //     code:data.current.weather_code,
        //     speed:data.current.wind_speed_10m,
        //     cityname
        // })
        
        
    }catch(error){
        // document.querySelector(".default-city-weather").style.border = '1px dotted red'
        // document.querySelector(".error-message").classList.add('error-display')
        // // console.error("error while fetching data:",error)
        // tempElement.classList.remove('shimmer')
        // codeElement.classList.remove('shimmer')
        // speedElement.classList.remove('shimmer')
    }
}