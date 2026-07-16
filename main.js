const api = {
  key: "7ac091fdd5234fe9ba4122630261607",
  base: "https://api.weatherapi.com/v1/"
}

const searchbox = document.querySelector('.search-box');
searchbox.addEventListener('keypress', setQuery);

function setQuery(evt) {
  // Supports both standard event.key and older keyCode systems
  if (evt.key === 'Enter' || evt.keyCode === 13) {
    getResults(searchbox.value.trim());
  }
}

function getResults(query) {
  if (!query) return;

  // Updated to point to WeatherAPI endpoint format
  fetch(`${api.base}current.json?key=${api.key}&q=${encodeURIComponent(query)}&aqi=no`)
    .then(response => {
      if (!response.ok) throw new Error('City not found');
      return response.json();
    })
    .then(displayResults)
    .catch(err => {
      console.error(err);
      alert("Could not find that city. Please try again!");
    });
}

function displayResults(weather) {
  // 1. Update Location (City, Country)
  let city = document.querySelector('.location .city');
  if (city) {
    city.innerText = `${weather.location.name}, ${weather.location.country}`;
  }

  // 2. Update Date
  let now = new Date();
  let date = document.querySelector('.location .date');
  if (date) {
    date.innerText = dateBuilder(now);
  }

  // 3. Update Temperature (Celsius)
  let temp = document.querySelector('.current .temp');
  if (temp) {
    temp.innerHTML = `${Math.round(weather.current.temp_c)}<span>°c</span>`;
  }

  // 4. Update Weather Condition (e.g., Sunny, Partly Cloudy)
  let weather_el = document.querySelector('.current .weather');
  if (weather_el) {
    weather_el.innerText = weather.current.condition.text;
  }

  // 5. Update Hi/Low 
  // Note: The "current" weather API doesn't provide daily min/max values.
  // We balance the original layout by displaying the "Feels Like" thermal index instead.
  let hilow = document.querySelector('.hi-low');
  if (hilow) {
    hilow.innerText = `Feels like: ${Math.round(weather.current.feelslike_c)}°c`;
  }
}

function dateBuilder(d) {
  let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  let day = days[d.getDay()];
  let date = d.getDate();
  let month = months[d.getMonth()];
  let year = d.getFullYear();

  return `${day} ${date} ${month} ${year}`;
}