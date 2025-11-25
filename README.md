# 🌤 Weather App

A simple, responsive weather application built with **React + Vite** that uses the **OpenWeatherMap API** to show current weather for any city.

The UI changes based on the weather condition:

- Dynamic background gradients (Clear, Clouds, Rain, Snow, Mist, Haze, etc.)
- Different weather icons (sunny, cloudy, rainy, snowy…)
- Map pin icon to show the current city
- Search bar with search icon
- Loading spinner while data is being fetched

---

## 🚀 Features

- 🔍 Search weather by **city name**
- 🌎 Uses **OpenWeatherMap** current weather API
- 🎨 Beautiful gradient background that changes with weather
- 🌤 Weather-specific icons using local images
- 📍 Map pin icon (Tabler Icons React)
- ⏳ Loading indicator while fetching data
- ⚛️ Built with **React**, bundled with **Vite**

---

## 🛠 Tech Stack

- **Frontend:** React, Vite
- **Styling:** CSS
- **HTTP Client:** Axios
- **Icons:** `@tabler/icons-react`
- **API:** [OpenWeatherMap](https://openweathermap.org/)

---

## 🔑 Setup: OpenWeatherMap API Key

1. Create a free account at [OpenWeatherMap](https://home.openweathermap.org/users/sign_up).
2. Go to **API keys** and copy your key.
3. In the project, create a file:

   ```bash
   src/apiKey.js
