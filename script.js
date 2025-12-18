const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const cityNameEl = document.getElementById('city-name');
const tempEl = document.getElementById('temp');
const descEl = document.getElementById('weather-desc');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind-speed');
const dateEl = document.getElementById('current-date');
const iconEl = document.getElementById('w-icon');

const date = new Date();
dateEl.innerText = date.toDateString();

async function checkWeather(city) {
    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            alert("City not found!");
            return;
        }

        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;
        const name = geoData.results[0].name;
        const country = geoData.results[0].country;

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        const current = weatherData.current;
        
        cityNameEl.innerText = `${name}, ${country}`;
        tempEl.innerText = `${Math.round(current.temperature_2m)}°C`;
        windEl.innerText = `${current.wind_speed_10m} km/h`;
        humidityEl.innerText = `${current.relative_humidity_2m}%`;
        descEl.innerText = getWeatherDescription(current.weather_code);

        updateBackground(current.temperature_2m);
        updateIcon(current.weather_code);

    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

function updateBackground(temp) {
    const body = document.body;
    if (temp > 20) {
        body.style.background = "linear-gradient(135deg, #FF512F 0%, #F09819 100%)";
    } else {
        body.style.background = "linear-gradient(135deg, #00C6FF 0%, #0072FF 100%)";
    }
}

function updateIcon(code) {
    iconEl.className = 'fa-solid weather-icon';
    if (code <= 1) iconEl.classList.add('fa-sun');
    else if (code <= 3) iconEl.classList.add('fa-cloud-sun');
    else if (code <= 48) iconEl.classList.add('fa-smog');
    else if (code <= 67) iconEl.classList.add('fa-cloud-rain');
    else if (code <= 77) iconEl.classList.add('fa-snowflake');
    else if (code <= 99) iconEl.classList.add('fa-bolt');
    else iconEl.classList.add('fa-cloud');
}

function getWeatherDescription(code) {
    const codes = {
        0: "Clear Sky",
        1: "Mainly Clear", 2: "Partly Cloudy", 3: "Overcast",
        45: "Fog", 48: "Depositing Rime Fog",
        51: "Light Drizzle", 53: "Moderate Drizzle", 55: "Dense Drizzle",
        61: "Slight Rain", 63: "Moderate Rain", 65: "Heavy Rain",
        71: "Slight Snow", 73: "Moderate Snow", 75: "Heavy Snow",
        95: "Thunderstorm"
    };
    return codes[code] || "Unknown";
}

searchBtn.addEventListener('click', () => {
    checkWeather(searchInput.value);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkWeather(searchInput.value);
    }
});

checkWeather("Ahmedabad");