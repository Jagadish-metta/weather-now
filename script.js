const getWeatherBtn = document.getElementById("getWeatherBtn");
const cityInput = document.getElementById("cityInput");

getWeatherBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) {
    showError("Please enter a city name.");
    return;
  }
  getCoordinates(city);
});

// Get coordinates using Open-Meteo Geo API
function getCoordinates(city) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

  fetch(geoUrl)
    .then((response) => response.json())
    .then((data) => {
      if (!data.results || data.results.length === 0)
        throw new Error("City not found");
      const { latitude, longitude, name, country } = data.results[0];
      getWeather(latitude, longitude, name, country);
    })
    .catch((err) => showError(err.message));
}

// Get weather data from Open-Meteo API
function getWeather(lat, lon, cityName, country) {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  fetch(weatherUrl)
    .then((response) => response.json())
    .then((data) => {
      displayWeather(cityName, country, data.current_weather);
    })
    .catch((err) => showError(err.message));
}

function displayWeather(city, country, weather) {
  document.getElementById("weatherResult").classList.remove("hidden");
  document.getElementById("errorMsg").classList.add("hidden");

  document.getElementById("cityName").innerText = `${city}, ${country}`;
  document.getElementById(
    "temperature"
  ).innerText = `Temperature: ${weather.temperature} °C`;
  document.getElementById(
    "windspeed"
  ).innerText = `Wind Speed: ${weather.windspeed} km/h`;
  document.getElementById(
    "weatherCode"
  ).innerText = `Weather Code: ${weather.weathercode}`;
}

function showError(message) {
  document.getElementById("errorMsg").innerText = message;
  document.getElementById("errorMsg").classList.remove("hidden");
  document.getElementById("weatherResult").classList.add("hidden");
}
