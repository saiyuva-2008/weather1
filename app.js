const API_KEY = "6b8b7a1524c4388f948ff59f2378dbe2"; 
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const weatherDisplay = document.getElementById("weather-display");
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");


// SHOW LOADING
function showLoading(){

weatherDisplay.innerHTML = `
<div class="loading-container">
<div class="spinner"></div>
<p>Loading weather...</p>
</div>
`;

}


// SHOW ERROR
function showError(message){

weatherDisplay.innerHTML = `
<div class="error-message">
<h3>⚠️ Error</h3>
<p>${message}</p>
</div>
`;

}


// DISPLAY WEATHER
function displayWeather(data){

const weatherHTML = `
<div class="weather-card">

<h2>${data.name}, ${data.sys.country}</h2>

<p class="temp">${Math.round(data.main.temp)}°C</p>

<p>${data.weather[0].description}</p>

<p>💧 Humidity: ${data.main.humidity}%</p>

<p>🌬 Wind: ${data.wind.speed} m/s</p>

</div>
`;

weatherDisplay.innerHTML = weatherHTML;

cityInput.focus();
}


// GET WEATHER
async function getWeather(city){

showLoading();

searchBtn.disabled = true;
searchBtn.textContent = "Searching...";

const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;

try{

const response = await axios.get(url);

console.log(response.data);

displayWeather(response.data);

}catch(error){

console.error(error);

if(error.response && error.response.status === 404){

showError("City not found. Please check spelling.");

}else{

showError("Something went wrong. Please try again.");

}

}
finally{

searchBtn.disabled = false;
searchBtn.textContent = "🔍 Search";

}

}


// SEARCH BUTTON EVENT
searchBtn.addEventListener("click", () => {

const city = cityInput.value.trim();

if(!city){

showError("Please enter a city name.");
return;

}

if(city.length < 2){

showError("City name too short.");
return;

}

getWeather(city);

cityInput.value = "";

});


// ENTER KEY SEARCH
cityInput.addEventListener("keypress", function(event){

if(event.key === "Enter"){

searchBtn.click();

}

});


// INITIAL MESSAGE
weatherDisplay.innerHTML = `
<div class="welcome-message">
<h3>👋 Welcome</h3>
<p>Enter a city name to get weather information.</p>
</div>
`;