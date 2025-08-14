const apiKey = 'ae6a7c4f4a9620e96207c4710c2fafbd';

const cityInput = document.getElementById("city");
const submit = document.getElementById("submit");
const cityName = document.getElementById("cityName");

const temp = document.getElementById("temp");
const temp2 = document.getElementById("temp2");
const min_temp = document.getElementById("min_temp");
const max_temp = document.getElementById("max_temp");

const humidity = document.getElementById("humidity");
const humidity2 = document.getElementById("humidity2");
const feels_like = document.getElementById("feels_like");

const wind_speed = document.getElementById("wind_speed");
const wind_speed2 = document.getElementById("wind_speed2");
const wind_degrees = document.getElementById("wind_degrees");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const getWeather = async (city) => {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    cityName.innerHTML = city;

    const response = await fetch(url);
    const data = await response.json();
    console.log(data);

    temp.innerHTML = data.main.temp;
    temp2.innerHTML = data.main.temp;
    min_temp.innerHTML = data.main.temp_min;
    max_temp.innerHTML = data.main.temp_max;

    humidity.innerHTML = data.main.humidity;
    humidity2.innerHTML = data.main.humidity;
    feels_like.innerHTML = data.main.feels_like;

    wind_speed.innerHTML = data.wind.speed;
    wind_speed2.innerHTML = data.wind.speed;
    wind_degrees.innerHTML = data.wind.deg;

    sunrise.innerHTML = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
    sunset.innerHTML = new Date(data.sys.sunset * 1000).toLocaleTimeString();

  } catch (error) {
    console.error('Error fetching weather data:', error);
    alert("Failed to fetch weather data. Please check the city name.");
  }
};

// Event listener for search button
submit.addEventListener('click', (e) => {
  e.preventDefault();
  const cityValue = cityInput.value.trim();
  if (cityValue !== "") {
    getWeather(cityValue);
  } else {
    alert("Please enter a city name.");
  }
});

// Function to update weather for common places in the table
const updateCommonPlacesWeather = async () => {
  const cities = [
    { name: "Nashik", ids: { weather: "nashik-weather", temp: "nashik-temp", humidity: "nashik-humidity", wind: "nashik-wind" } },
    { name: "Pune", ids: { weather: "pune-weather", temp: "pune-temp", humidity: "pune-humidity", wind: "pune-wind" } },
    { name: "Kolkata", ids: { weather: "kolkata-weather", temp: "kolkata-temp", humidity: "kolkata-humidity", wind: "kolkata-wind" } },
    { name: "Nagpur", ids: { weather: "nagpur-weather", temp: "nagpur-temp", humidity: "nagpur-humidity", wind: "nagpur-wind" } },
  ];

  for (const city of cities) {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.name}&appid=${apiKey}&units=metric`;
      const response = await fetch(url);
      const data = await response.json();
      // Weather description
      document.getElementById(city.ids.weather).textContent = data.weather[0].main;
      // Temperature
      document.getElementById(city.ids.temp).textContent = `${Math.round(data.main.temp)}°C`;
      // Humidity
      document.getElementById(city.ids.humidity).textContent = `${data.main.humidity}%`;
      // Wind speed
      document.getElementById(city.ids.wind).textContent = `${data.wind.speed} km/hr`;
    } catch (error) {
      document.getElementById(city.ids.weather).textContent = "-";
      document.getElementById(city.ids.temp).textContent = "-";
      document.getElementById(city.ids.humidity).textContent = "-";
      document.getElementById(city.ids.wind).textContent = "-";
    }
  }
};

// Load default city and update common places on page load
getWeather("Nashik");
updateCommonPlacesWeather();
