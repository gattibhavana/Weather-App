import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    if (!city) return; // Do nothing if input is empty
    const apiKey = "4113283f2f692ac2e20e72ac9bf2aa26"; // <-- Replace with your OpenWeatherMap API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod === 200) {
        setWeather(data);
      } else {
        alert("City not found!");
        setWeather(null);
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
      alert("Error fetching weather data");
    }
  };

  return (
    <div style={{
      textAlign: "center",
      marginTop: "50px",
      fontFamily: "Arial, sans-serif"
    }}>
      <h2>🌤️ Weather App</h2>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
        style={{ padding: "10px", width: "200px", borderRadius: "5px", marginRight: "10px" }}
      />
      <button
        onClick={fetchWeather}
        style={{ padding: "10px 20px", borderRadius: "5px", cursor: "pointer", backgroundColor: "#1e90ff", color: "white", border: "none" }}
      >
        Get Weather
      </button>

      {weather && weather.main && (
        <div style={{ marginTop: "30px" }}>
          <h3>{weather.name}, {weather.sys.country}</h3>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Condition: {weather.weather[0].description}</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind Speed: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default App;
