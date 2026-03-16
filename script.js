const apiKey = "00e2226fd86346449d1c8a7175168c92";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const result = document.getElementById("weatherResult");

searchBtn.addEventListener("click", getWeather);

function getWeather() {

  const zip = cityInput.value;

  const url = `https://api.openweathermap.org/data/2.5/weather?zip=${zip},us&appid=${apiKey}&units=imperial`;


  fetch(url)
  .then(response => response.json())
  .then(data => {

    if(data.cod != 200){
      result.innerHTML = "Location not found";
      return;
    }

    const temp = data.main.temp;
    const description = data.weather[0].description;
    const name = data.name;

    result.innerHTML = `
      <h2>${name}</h2>
      <p>${temp} °F</p>
      <p>${description}</p>
    `;

  })
  .catch(error => {
    result.innerHTML = "Error getting weather data";
  });
}
