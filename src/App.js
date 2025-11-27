import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ErrorMessage from "./components/ErrorMessage";
import LoadingSpinner from "./components/LoadingSpinner";
import "./App.css";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchCity, setSearchCity] = useState("Toronto");
  const [theme, setTheme] = useState("light");

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

  // Fetch weather data from OpenWeatherMap API
  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);

    try {
      // First, try to fetch from the public API if key is available
      if (API_KEY) {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error(`City "${city}" not found. Please try another city.`);
          } else if (response.status === 401) {
            throw new Error("Invalid API key. Please check your configuration.");
          } else {
            throw new Error("Failed to fetch weather data. Please try again.");
          }
        }

        const data = await response.json();
        setWeatherData(data);
        // Update theme based on time of day
        updateTheme(data.sys.sunset);
      } else {
        // Fallback to mock data from public JSON
        const response = await fetch("/weather_api_output.json");
        if (!response.ok) {
          throw new Error("Unable to load weather data.");
        }
        const data = await response.json();

        // The mock file contains temperatures in Kelvin. Convert to Celsius.
        const kelvinToCelsius = (k) => Math.round((k - 273.15) * 10) / 10;

        if (data && data.main) {
          data.main = {
            ...data.main,
            temp: kelvinToCelsius(data.main.temp),
            feels_like: kelvinToCelsius(data.main.feels_like),
            temp_min: kelvinToCelsius(data.main.temp_min),
            temp_max: kelvinToCelsius(data.main.temp_max),
          };
        }

        // Make fallback respect the searched city so the search feels responsive
        if (city) {
          data.name = city;
        }

        setWeatherData(data);
      }
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  // Update theme based on sunset time
  const updateTheme = (sunsetTimestamp) => {
    const now = Date.now() / 1000;
    if (now > sunsetTimestamp) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  // Fetch weather on component mount
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchWeather(searchCity);
  }, []);

  const handleSearch = (city) => {
    setSearchCity(city);
    fetchWeather(city);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className={`app-container ${theme}`}>
      <header className="app-header">
        <h1>🌤️ Weather App</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </header>

      <main className="app-main">
        <SearchBar onSearch={handleSearch} />

        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}
        {weatherData && !loading && <WeatherCard weatherData={weatherData} />}
        {!weatherData && !loading && !error && (
          <div className="no-data">
            <p>Search for a city to see the weather forecast.</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by OpenWeatherMap API</p>
      </footer>
    </div>
  );
}

export default App;