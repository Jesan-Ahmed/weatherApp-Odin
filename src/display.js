import searchBtnImg from "./resources/searchbar-icon/searchBtn.svg"

function createformContainer(){
    const body = document.querySelector("body");
    const div1 = document.createElement("div");
    const h1 = document.createElement("h1");

    h1.textContent ="Weather App";

    div1.classList.add("div1");
    
    div1.appendChild(h1);
    body.appendChild(div1);

    createLocationForm(div1);
}

function createLocationForm(maindiv){
    const formDiv = document.createElement("div");
    const form = document.createElement("form");
    const LocationInput = document.createElement("input");
    const LocationInputBtn = document.createElement("button");
    const LocationInputBtnImg = document.createElement("img");

    LocationInputBtn.type = "submit";

    LocationInputBtnImg.src = searchBtnImg;
    LocationInputBtnImg.alt = "search button";
    LocationInputBtnImg.classList.add("searchbar-img");

    formDiv.classList.add("form-div");
    form.classList.add("form");
    LocationInputBtn.classList.add("location-input-btn");

    LocationInput.type = "text";
    LocationInput.name = "location";
    LocationInput.id = "location";

    LocationInput.setAttribute("aria-label", "Enter city or location for weather");
    LocationInput.setAttribute("autocomplete", "off");
    LocationInput.placeholder = "Enter Location...";

    LocationInputBtn.appendChild(LocationInputBtnImg);
    form.appendChild(LocationInput);
    form.appendChild(LocationInputBtn);
    formDiv.appendChild(form);
    maindiv.appendChild(formDiv);

}

function errorDiv(errorMessage){
    const body = document.querySelector("body");
    const maindiv = document.querySelector(".current-data");
    let p = document.querySelector(".errordiv p");
    let div = document.querySelector(".errordiv");
    
    if(maindiv){
        maindiv.remove();
    }
    if(!div){
        div = document.createElement("div");
        p = document.createElement("p");
        div.classList.add("errordiv");
        div.appendChild(p);
        body.appendChild(div);
    }
    p.textContent = errorMessage;
    
}

function forcastWeather(temperature, humidity, windSpeed, windDirection, visibility, icon, date, city, latitude, longitude){
    const body = document.querySelector("body");
    const errorDiv = document.querySelector(".errordiv"); 
    let maindiv = document.querySelector(".current-data");
    let locationDiv = document.querySelector(".location-div");
    let tempDiv = document.querySelector(".temp-div");
    let humidityDiv = document.querySelector(".humidity");
    let visibilityDiv = document.querySelector(".visibility");
    let windSpeedDiv = document.querySelector(".wind-speed");
    let windDirectionDiv = document.querySelector(".wind-direction");
    
    let locationP = document.querySelector(".location-p");
    let cordinate = document.querySelector(".cordinate");
    let dateP = document.querySelector(".date-p");

    let tempP = document.querySelector(".temp-p");
    let degreeSign = document.querySelector(".degree-sign");
    let signP = document.querySelector(".sign-p");
    let weatherCondition = document.querySelector(".weather-condition");
    let weatherImg = document.querySelector(".weather-img");
    let weatherStatus = document.querySelector(".weather-status");

    let humidityTitle = document.querySelector(".humidity-title");
    let humidityP = document.querySelector(".humidity-p");
    let visibilityTitle = document.querySelector(".visibility-title");
    let visibilityP = document.querySelector(".visibility-p");
    let windSpeedTitle = document.querySelector(".windSpeed-title");
    let windSpeedP = document.querySelector(".windSpeed-p");
    let windDirectionTitle = document.querySelector(".windDirection-title");
    let windDirectionP = document.querySelector(".windDirection-p");

    if(errorDiv){
        errorDiv.remove();
    }

    if(!maindiv){
        maindiv = document.createElement("div");
        maindiv.classList.add("current-data");
        body.appendChild(maindiv);
        
        locationDiv = document.createElement("div");
        locationDiv.classList.add("location-div");
        maindiv.appendChild(locationDiv);

        tempDiv = document.createElement("div");
        tempDiv.classList.add("temp-div");
        maindiv.appendChild(tempDiv);

        humidityDiv = document.createElement("div");
        humidityDiv.classList.add("humidity");
        maindiv.appendChild(humidityDiv);

        visibilityDiv = document.createElement("div");
        visibilityDiv.classList.add("visibility");
        maindiv.appendChild(visibilityDiv);

        windSpeedDiv = document.createElement("div");
        windSpeedDiv.classList.add("wind-speed");
        maindiv.appendChild(windSpeedDiv);

        windDirectionDiv = document.createElement("div");
        windDirectionDiv.classList.add("wind-direction");
        maindiv.appendChild(windDirectionDiv);

        locationP = document.createElement("p");
        locationP.classList.add("location-p");
        locationDiv.appendChild(locationP);

        cordinate = document.createElement("p");
        cordinate.classList.add("cordinate");
        locationDiv.appendChild(cordinate);

        dateP = document.createElement("p");
        dateP.classList.add("date-p");
        locationDiv.appendChild(dateP);

        tempP = document.createElement("p");
        tempP.classList.add("temp-p");
        tempDiv.appendChild(tempP);
        
        degreeSign = document.createElement("p");
        degreeSign.classList.add("degree-sign");
        tempDiv.appendChild(degreeSign);

        signP = document.createElement("p");
        signP.classList.add("sign-p");
        tempDiv.appendChild(signP);

        weatherCondition = document.createElement("div");
        weatherCondition.classList.add("weather-condition");
        tempDiv.appendChild(weatherCondition);

        weatherImg = document.createElement("img");
        weatherImg.classList.add("weather-img");
        weatherCondition.appendChild(weatherImg);

        weatherStatus = document.createElement("p");
        weatherStatus.classList.add("weather-status");
        weatherCondition.appendChild(weatherStatus);

        humidityTitle = document.createElement("p");
        humidityP = document.createElement("p");
        humidityTitle.classList.add("humidity-title");
        humidityP.classList.add("humidity-p");
        humidityDiv.appendChild(humidityTitle);
        humidityDiv.appendChild(humidityP);

        visibilityTitle = document.createElement("p");
        visibilityP = document.createElement("p");
        visibilityTitle.classList.add("visibility-title");
        visibilityP.classList.add("visibility-p");
        visibilityDiv.appendChild(visibilityTitle);
        visibilityDiv.appendChild(visibilityP);

        windSpeedTitle = document.createElement("p");
        windSpeedP = document.createElement("p");
        windSpeedTitle.classList.add("windSpeed-title");
        windSpeedP.classList.add("windSpeed-p");
        windSpeedDiv.appendChild(windSpeedTitle);
        windSpeedDiv.appendChild(windSpeedP);

        windDirectionTitle = document.createElement("p");
        windDirectionP = document.createElement("p");
        windDirectionTitle.classList.add("windDirection-title");
        windDirectionP.classList.add("windDirection-p");
        windDirectionDiv.appendChild(windDirectionTitle);
        windDirectionDiv.appendChild(windDirectionP);

    }

    const newDate = new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', });

    locationP.textContent = city.charAt(0).toUpperCase() + city.slice(1);
    cordinate.textContent = `(${latitude}N, ${longitude}W)`;
    dateP.textContent = newDate;

    tempP.textContent = temperature;
    degreeSign.textContent = "o";
    signP.textContent = "C";

    import (`./resources/weather-icon/${icon}.svg`).then(module =>{
        weatherImg.src = module.default;
        weatherImg.alt = icon;
        weatherStatus.textContent = icon.replace(/-/g, " ");
    });

    humidityTitle.textContent = "Humidity";
    visibilityTitle.textContent = "Visibility";
    windSpeedTitle.textContent = "Wind Speed";
    windDirectionTitle.textContent = "Wind Direction";

    humidityP.textContent = humidity;
    visibilityP.textContent = visibility;
    windSpeedP.textContent = windSpeed; 
    windDirectionP.textContent = windDirection;


    console.log({temperature, humidity, windSpeed, windDirection, visibility, icon, date, city, latitude, longitude});
    
}

function display(){
    createformContainer();
}

export { display, errorDiv, forcastWeather };