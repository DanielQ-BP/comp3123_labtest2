# 101384549_comp3123_labtest2 — Weather App

This repository contains the Weather App built for COMP3123 Lab Test 2. The app shows current weather for a searched city using the OpenWeatherMap Current Weather API (with a local mock fallback).

## What this submission includes

- React app source in `src/`
- Public assets in `public/` (includes `weather_api_output.json` mock)
- `README_WEATHER.md` — detailed project documentation
- `.env.example` — sample environment file for the API key
- `SUBMISSION.docx` — screenshots + GitHub link (add this before zipping)

## Lab requirements covered

- Use a public weather API (OpenWeatherMap) to show current weather
- Demonstrates React concepts: `useState`, `useEffect`, props, and component composition
- Search by city, display temperature, condition, icon, and additional metrics
- Responsive UI and simple theming

## API used

Primary: OpenWeatherMap Current Weather API

Endpoint used:
```
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric
```

If you do not provide an API key the app falls back to `public/weather_api_output.json` (mock data). Add a real key in a `.env` file as described below to enable live data.

## Setup (run locally)

1. Clone the repo and change to the project folder (the folder that contains `package.json`):

```powershell
git clone <your-repo-url>
cd 101384549_comp3123_labtest2
```

2. Install dependencies:

```powershell
npm install
```

3. (Optional) Add your OpenWeatherMap API key:

- Create a `.env` file in the project root (do NOT commit this file):

```
REACT_APP_WEATHER_API_KEY=your_api_key_here
```

4. Start the app:

```powershell
npm start
```

If port 3000 is busy the dev server will prompt to use another port (e.g., 3001). Open the URL printed in the terminal.

## How to use

1. Open the app in your browser (shown in terminal after `npm start`).
2. Type a city name into the search bar and press Enter or click Search.
3. The app will show current weather (temperature, description, icon) and additional metrics.
4. Toggle theme from the top-right button.


## Troubleshooting

- If the UI shows unexpectedly large temperatures, the fallback mock uses Kelvin — the app converts mock Kelvin values to Celsius automatically.
- If the search doesn't update when using mock data, the app will still update the displayed city name to the searched term but metric values are from the mock file.
- To use live search results, add a valid OpenWeatherMap API key to `.env` and restart the dev server.

## Contact / Author

Student ID: 101384549

Repository: (https://github.com/DanielQ-BP/comp3123_labtest2)
