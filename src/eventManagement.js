import { errorDiv, forcastWeather } from "./display";

function eventListeners(){
    const form = document.querySelector(".form");
    const locationInput = document.querySelector("#location");

    form.addEventListener("submit", async (e)=>{
        let value = locationInput.value.trim();
        const regex = /^[a-zA-Z\s]+$/;
        e.preventDefault();
        try{
            if (value.length === 0 || !regex.test(value)){
                throw new Error("Invalid Location Input");
            }
            const weatherJson = await getWeather(value);
            forcastWeather(weatherJson.currentConditions.temp,
                        weatherJson.currentConditions.humidity,
                        weatherJson.currentConditions.windspeed,
                        weatherJson.currentConditions.winddir,
                        weatherJson.currentConditions.visibility,
                        weatherJson.currentConditions.icon,
                        weatherJson.days[0].datetime,
                        weatherJson.address,
                        weatherJson.latitude,
                        weatherJson.longitude);

            console.log(weatherJson);
        }
        catch(e){
            errorDiv(e);
        }
    });
}

async function getWeather(location = ""){
    try{
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/?key=PHZ8Y8U6SV33HGUPQP4UBV99B&unitGroup=uk`)
        
        if(!response.ok){
            if(response.status == 400){
                throw new Error("Location not found or invalid location");
            }
            throw new Error(`API ERROR: ${response.status}`);
        }
        return await response.json();
    }
    catch(e){
        errorDiv(e);
    }
}

export { eventListeners };
