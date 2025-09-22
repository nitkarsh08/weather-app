import React from "react";

const WeatherCard = ({ weather }) => {
  const { name, main, weather: w } = weather;
  const icon = `http://openweathermap.org/img/wn/${w[0].icon}@2x.png`;

  return (
    <div className="weather-card">
      <h2>{name}</h2>
      <img src={icon} alt={w[0].description} className="weather-icon" />
      <p className="temp">{Math.round(main.temp)}°C</p>
      <p className="desc">{w[0].description}</p>
    </div>
  );
};

export default WeatherCard;
