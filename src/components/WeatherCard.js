import React from "react";
import "./WeatherCard.css";

function WeatherCard({ weatherData }) {
  const {
    name,
    sys,
    main,
    weather,
    wind,
    clouds,
    visibility,
  } = weatherData;

  const weatherIcon = weather[0].icon;
  const weatherDescription = weather[0].description;
  const temperature = Math.round(main.temp);
  const feelsLike = Math.round(main.feels_like);
  const humidity = main.humidity;
  const pressure = main.pressure;
  const windSpeed = wind.speed;
  const cloudiness = clouds.all;
  const visibilityKm = (visibility / 1000).toFixed(1);

  // Get country name from country code
  const getCountryName = (code) => {
    const names = {
      US: "United States",
      CA: "Canada",
      GB: "United Kingdom",
      AU: "Australia",
      DE: "Germany",
      FR: "France",
      IT: "Italy",
      ES: "Spain",
      JP: "Japan",
      CN: "China",
      IN: "India",
      BR: "Brazil",
    };
    return names[code] || code;
  };

  return (
    <div className="weather-card">
      <div className="weather-header">
        <div className="location">
          <h2>{name}</h2>
          <p className="country">{getCountryName(sys.country)}</p>
        </div>
        <img
          src={`http://openweathermap.org/img/wn/${weatherIcon}@4x.png`}
          alt={weatherDescription}
          className="weather-icon"
        />
      </div>

      <div className="temperature-section">
        <div className="main-temp">{temperature}°C</div>
        <div className="feels-like">Feels like {feelsLike}°C</div>
        <div className="description">{weatherDescription}</div>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="label">💧 Humidity</span>
          <span className="value">{humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="label">💨 Wind Speed</span>
          <span className="value">{windSpeed} m/s</span>
        </div>
        <div className="detail-item">
          <span className="label">🔽 Pressure</span>
          <span className="value">{pressure} hPa</span>
        </div>
        <div className="detail-item">
          <span className="label">☁️ Cloudiness</span>
          <span className="value">{cloudiness}%</span>
        </div>
        <div className="detail-item">
          <span className="label">👁️ Visibility</span>
          <span className="value">{visibilityKm} km</span>
        </div>
        <div className="detail-item">
          <span className="label">🌅 Sunrise</span>
          <span className="value">
            {new Date(sys.sunrise * 1000).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      </div>

      <div className="weather-footer">
        <p>Last updated: {new Date().toLocaleString()}</p>
      </div>
    </div>
  );
}

export default WeatherCard;
