const API_KEY = "6728b5524dcad1fd0d7f6ed10dce11bc";
const BASE_URL = "http://api.weatherstack.com/";

async function fetchWeather() {

    const location = document.getElementById("locationInput").value;
    const endpoint = document.getElementById("endpoint").value;
    const resultDiv = document.getElementById("weatherData");

    if (!location) {
        alert("Please enter a location");
        return;
    }

    let url = "";

    if (endpoint === "current") {
        url = `${BASE_URL}current?access_key=${API_KEY}&query=${location}`;
    }
    else if (endpoint === "forecast") {
        url = `${BASE_URL}forecast?access_key=${API_KEY}&query=${location}`;
    }
    else if (endpoint === "historical") {
        const today = new Date().toISOString().split("T")[0];
        url = `${BASE_URL}historical?access_key=${API_KEY}&query=${location}&historical_date=${today}`;
    }

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            resultDiv.innerHTML = `<p>${data.error.info}</p>`;
            return;
        }

        if (endpoint === "current") {
            displayCurrent(data);
        }
        else if (endpoint === "forecast") {
            displayForecast(data);
        }
        else if (endpoint === "historical") {
            displayHistorical(data);
        }

    } catch (error) {
        resultDiv.innerHTML = `<p>Error fetching data</p>`;
    }
}

function displayCurrent(data) {
    document.getElementById("weatherData").innerHTML = `
        <p><strong>Location:</strong> ${data.location.name}</p>
        <p><strong>Temperature:</strong> ${data.current.temperature}°C</p>
        <p><strong>Weather:</strong> ${data.current.weather_descriptions}</p>
        <p><strong>Humidity:</strong> ${data.current.humidity}%</p>
        <p><strong>Wind Speed:</strong> ${data.current.wind_speed} km/h</p>
    `;
}

function displayForecast(data) {
    let forecastHTML = "";
    const forecast = data.forecast;

    for (let date in forecast) {
        forecastHTML += `
            <p><strong>${date}</strong></p>
            <p>Min: ${forecast[date].mintemp}°C</p>
            <p>Max: ${forecast[date].maxtemp}°C</p>
            <hr>
        `;
    }

    document.getElementById("weatherData").innerHTML = forecastHTML;
}

function displayHistorical(data) {
    const date = Object.keys(data.historical)[0];
    const hist = data.historical[date];

    document.getElementById("weatherData").innerHTML = `
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Avg Temp:</strong> ${hist.avgtemp}°C</p>
        <p><strong>Sun Hours:</strong> ${hist.sunhour}</p>
    `;
}
