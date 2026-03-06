function WeatherApp(apiKey){

this.apiKey = apiKey
this.apiUrl = "https://api.openweathermap.org/data/2.5/weather"

this.searchBtn = document.getElementById("search-btn")
this.cityInput = document.getElementById("city-input")
this.weatherDisplay = document.getElementById("weather-display")

this.recentSearchesSection = document.getElementById("recent-searches-section")
this.recentSearchesContainer = document.getElementById("recent-searches-container")

this.recentSearches = []
this.maxRecentSearches = 5

this.init()
}

WeatherApp.prototype.init = function(){

this.searchBtn.addEventListener("click",this.handleSearch.bind(this))

this.cityInput.addEventListener("keypress",(e)=>{
if(e.key==="Enter"){
this.handleSearch()
}
})

this.loadRecentSearches()
this.loadLastCity()

const clearBtn=document.getElementById("clear-history-btn")

if(clearBtn){
clearBtn.addEventListener("click",this.clearHistory.bind(this))
}

}

WeatherApp.prototype.handleSearch = function(){

const city=this.cityInput.value.trim()

if(city===""){
alert("Please enter a city")
return
}

this.getWeather(city)

}

WeatherApp.prototype.getWeather = async function(city){

const url=`${this.apiUrl}?q=${city}&appid=${this.apiKey}&units=metric`

try{

const response = await axios.get(url)

const data=response.data

this.weatherDisplay.innerHTML=`
<h2>${data.name}</h2>
<h3>${data.main.temp} °C</h3>
<p>${data.weather[0].description}</p>
`

this.saveRecentSearch(city)

localStorage.setItem("lastCity",city)

}

catch(error){
this.weatherDisplay.innerHTML="City not found"
}

}

WeatherApp.prototype.loadRecentSearches=function(){

const saved=localStorage.getItem("recentSearches")

if(saved){
this.recentSearches=JSON.parse(saved)
}

this.displayRecentSearches()

}

WeatherApp.prototype.saveRecentSearch=function(city){

const cityName = city.charAt(0).toUpperCase() + city.slice(1).toLowerCase()

const index=this.recentSearches.indexOf(cityName)

if(index>-1){
this.recentSearches.splice(index,1)
}

this.recentSearches.unshift(cityName)

if(this.recentSearches.length>this.maxRecentSearches){
this.recentSearches.pop()
}

localStorage.setItem("recentSearches",JSON.stringify(this.recentSearches))

this.displayRecentSearches()

}

WeatherApp.prototype.displayRecentSearches=function(){

this.recentSearchesContainer.innerHTML=""

if(this.recentSearches.length===0){
this.recentSearchesSection.style.display="none"
return
}

this.recentSearchesSection.style.display="block"

this.recentSearches.forEach((city)=>{

const btn=document.createElement("button")

btn.className="recent-search-btn"
btn.textContent=city

btn.addEventListener("click",()=>{
this.cityInput.value=city
this.getWeather(city)
})

this.recentSearchesContainer.appendChild(btn)

})

}

WeatherApp.prototype.loadLastCity=function(){

const lastCity=localStorage.getItem("lastCity")

if(lastCity){
this.getWeather(lastCity)
}

}

WeatherApp.prototype.clearHistory=function(){

if(confirm("Clear all recent searches?")){

this.recentSearches=[]

localStorage.removeItem("recentSearches")

this.displayRecentSearches()

}

}

const app = new WeatherApp("6b8b7a1524c4388f948ff59f2378dbe2")