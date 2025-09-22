import React, { useState } from "react";
import axios from "axios";
import WeatherCard from "./WeatherCard.jsx";
import "./App.css";

const API_KEY = "aa6eea157dda5eb8a0cdb7d5ce43f209";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 const getWeather = async () => {
  if (!city) return;
  const cityName = city.trim(); // remove spaces
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`
    );
    setWeather(response.data);
  } catch (err) {
    setError("City not found");
    setWeather(null);
  }
};

  return (
    <div className="app">
      <h1 className="title">Weather App 🌤</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;
