import "./WeahtherCard.css";
import weather from "../assets/200@3x.svg";
import clear_icon from "../assets/113@3x.svg";
import drizzle_icon from "../assets/116@3x.svg";
import rain_icon from "../assets/308@3x.svg";
import snow_icon from "../assets/338@3x.svg";

import { Search } from "react-feather";
import axios from "axios";
import { useRef, useState } from "react";

// src/types.ts
export interface WeatherData {
  humidity: number;
  pressure: number;
  visibility: number;
  location: string;
  description: string;
  windSpeed: number;
  temperature: number;
  icon: string;
  sunrise: string;
  sunset: string;
}

export interface WeatherError {
  message: string;
}

function WeahtherCard() {
  const InputRef = useRef<HTMLInputElement>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const formatTime = (timestamp: number): string => {
    return new Date(timestamp * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const allIcons: { [key: string]: string } = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": clear_icon,
    "02n": clear_icon,
    "03d": clear_icon,
    "03n": clear_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  };

  const WeatherData = async (cityname: string): Promise<void> => {
    setLoading(true);
    try {
      const { data } = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${
          import.meta.env.VITE_ID
        }`
      );
      const icon = allIcons[data.weather[0].icon] || clear_icon;

      setWeatherData({
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        visibility: data.visibility / 1000,
        location: `${data.name}, ${data.sys.country}`,
        description: data.weather[0].description,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp - 273.15),
        icon,
        sunrise: formatTime(data.sys.sunrise),
        sunset: formatTime(data.sys.sunset),
      });
      setLoading(false);
      setSearchError(null);
    } catch (error: any) {
      setLoading(false);
      setSearchError(error?.response?.data?.message || "An error occurred");
    }
  };

  return (
    <div className="Weather-card">
      <header className="weather-header">
        <h1 className="weather-header">Weather App</h1>
        <img className="weather-icon" alt="weather icon" src={weather} />
      </header>
      <div
        onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" && InputRef.current) {
            WeatherData(InputRef.current.value);
          }
        }}
        className="search-input"
      >
        <input
          className="weather-search"
          type="text"
          placeholder="enter country name"
          ref={InputRef}
        />
        <Search className="search-icon" />
      </div>
      {searchError && (
        <div className="error-message">{searchError.toString()}</div>
      )}
      {loading ? (
        <div>Loading...</div>
      ) : weatherData ? (
        <div className="weather-info-layout">
          <div className="weather-info">
            <img src={weatherData.icon} alt={weatherData.description} />
          </div>
          <div className="weather-info">Humidity: {weatherData.humidity}</div>
          <div className="weather-info">Sunrise: {weatherData.sunrise}</div>
          <div className="weather-info">Sunset: {weatherData.sunset}</div>
          <div className="weather-info">Pressure: {weatherData.pressure}</div>
          <div className="weather-info">
            Description: {weatherData.description}
          </div>
          <div className="weather-info">Location: {weatherData.location}</div>
          <div className="weather-info">windSpeed: {weatherData.windSpeed}</div>
          <div className="weather-info">
            Temperature: {weatherData.temperature}°C
          </div>
        </div>
      ) : (
        <div></div>
      )}
    </div>
  );
}

export default WeahtherCard;
