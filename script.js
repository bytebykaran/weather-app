const apiKey="YOUR_API_KEY"
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q="

const searchBox=document.querySelector('.search input')
const searchBtn=document.querySelector('.search button')
const weatherIcon=document.querySelector('.weather-icon')

async function checkWeather(city) {
    const response=await fetch(apiUrl+city+`&appid=${apiKey}`)
    if(response.status==404){
        document.querySelector('.error').style.display="block";
        document.querySelector('.weather').style.display="none";
    }
    else{
        var data=await response.json()
        const temperature=document.querySelector('.temp')
        const cityName=document.querySelector('.city')
        const humidity=document.querySelector('.humidity')
        const wind=document.querySelector('.wind')
    
        temperature.innerHTML=Math.round(data.main.temp)+"°c"
        cityName.innerHTML=data.name
        humidity.innerHTML=data.main.humidity+"%"
        wind.innerHTML=data.wind.speed+"km/h"
    
        const WeatherCondition=data.weather[0].main;
        if(WeatherCondition==="Clear"){
            weatherIcon.src="images/clear.png";
        }
        else if(WeatherCondition==='Clouds'){
            weatherIcon.src="images/clouds.png";
        }
        else if(WeatherCondition==="Mist"){
            weatherIcon.src="images/mist.png";
        }
        else if(WeatherCondition==="Drizzle"){
            weatherIcon.src="images/drizzle.png";
        }
        else if(WeatherCondition==="Rain"){
            weatherIcon.src="images/rain.png";
        }
        else if(WeatherCondition==="Snow"){
            weatherIcon.src="images/snow.png"
        }
        document.querySelector('.weather').style.display="block";
        document.querySelector('.error').style.display="none"
    }
}

searchBtn.addEventListener('click',function(){
    checkWeather(searchBox.value);
    searchBox.value="";
})

searchBox.addEventListener('keydown',function(event){
    if(event.key==="Enter"){
        checkWeather(searchBox.value);
        searchBox.value="";
    }
})