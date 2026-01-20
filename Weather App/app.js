const API_KEY = "90255bbf8f1d35c978990cc010e5ba91";
const form = document.querySelector("form");
const search = document.querySelector("#search");
const weather = document.querySelector("#weather");

form.addEventListener( "submit",function(event) {
    getWeather(search.value)
    event.preventDefault();
});

async function getWeather(city) {
    weather.innerHTML = `<h2> Loading... <h2>`
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json()
    showWeather(data);
}

function showWeather(data){
    if (data.cod == "404") {
        weather.innerHTML = `<h2> City Not Found <h2>`
        return;
    }
    weather.innerHTML =
       `<div>
       <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="">
   </div>
   <div>
       <h2>${data.main.temp} ℃</h2>
       <h4> ${data.weather[0].main} </h4>
   </div>`
}