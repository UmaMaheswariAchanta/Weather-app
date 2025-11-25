import { useEffect, useState } from "react";
import axios from "axios";

import cloudy from "../assets/images/cloudy.png";
import loadingGif from "../assets/images/loading.gif";
import rainy from "../assets/images/rainy.png";
import snowy from "../assets/images/snowy.png";
import sunny from "../assets/images/sunny.png";

import { API_KEY } from "../apiKey";
import "./weatherApp.css";

import { IconMapPinFilled, IconSearch } from "@tabler/icons-react";

const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const weatherImages = {
  clear: sunny,
  clouds: cloudy,
  rain: rainy,
  snow: snowy,
  haze: cloudy,
  mist: cloudy,
  fog: cloudy,
};

const backgroundImages = {
  Clear: "linear-gradient(to right, #50c9c3, #96deda)",
  Clouds: "linear-gradient(to right, #757f9a, #d7dde8)",
  Rain: "linear-gradient(to right, #4facfe, #00f2fe)",
  Snow: "linear-gradient(to right, #aff2ff, #ffffff)",
  Mist: "linear-gradient(to right, #606c88, #9aa5b1)",
  Haze: "linear-gradient(to right, #606c88, #9aa5b1)",
  Fog: "linear-gradient(to right, #606c88, #9aa5b1)",
};

const WeatherApp = function () {
  const [city, setCity] = useState("New Delhi");   // last searched city
  const [query, setQuery] = useState("New Delhi"); // textbox value
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // initial load
  useEffect(() => {
    fetchResult("New Delhi");
  }, []);

  const fetchResult = async (cityName) => {
    if (!cityName) return;

    try {
      setIsLoading(true);
      setError("");

      const response = await axios.get(API_URL, {
        params: { q: cityName, appid: API_KEY },
      });

      // small delay so loading gif is visible
      await new Promise((resolve) => setTimeout(resolve, 700));

      console.log("Response", response);
      setData(response.data);
      setCity(cityName);
    } catch (err) {
      console.error(err);
      setError("City not found");
      setData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && query.trim() !== "") {
      fetchResult(query.trim());
    }
  };

  const handleSearchClick = () => {
    if (query.trim() !== "") {
      fetchResult(query.trim());
    }
  };

  const weatherName = data?.weather?.[0]?.main ?? "Clear"; // "Mist", "Clouds", etc.

  const backgroundImage =
    data?.weather && backgroundImages[weatherName]
      ? backgroundImages[weatherName]
      : backgroundImages.Clear;

  const weatherKey = weatherName.toLowerCase();
  const weatherIcon = weatherImages[weatherKey] ?? sunny;

  const cityName = data?.name ?? city;

  return (
    <div className="container">
      <div
        className="weather-app"
        style={{
          backgroundImage: backgroundImage.replace("to right", "to top"),
        }}
      >
        
        <div className="top-section">
          <IconMapPinFilled size={22} stroke={1.8} />
          <div className="top-text">
            <span className="city-name">{cityName}</span>
            <span className="weather-main-small">
              {data ? weatherName : "—"}
            </span>
          </div>
        </div>

       
        <div className="search-row">
          <input
            className="search-bar"
            type="text"
            placeholder="Type city and press Enter…"
            value={query}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
          />
          <button className="search-button" onClick={handleSearchClick}>
            <IconSearch size={18} stroke={2} />
          </button>
        </div>

        
        <div className="center-content">
          {isLoading ? (
            <img src={loadingGif} alt="Loading" className="loading" />
          ) : error ? (
            <p className="error-text">{error}</p>
          ) : (
            <>
              <img
                src={weatherIcon}
                alt={weatherName}
                className="weather-icon"
              />
              <p className="weather-main-large">{weatherName}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherApp;
