import axios from "axios";

const weatherCodes: Record<number, string> = {
  0: "Clear sky",
  1: "Mostly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Rime fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Dense drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  80: "Rain showers",
  95: "Thunderstorm"
};

type OpenMeteoResponse = {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
  current_units: {
    temperature_2m: string;
  };
};

export type Weather = {
  city: string;
  condition: string;
  temperature: number;
  unit: string;
};

export const weatherService = {
  async getCurrentWeather(): Promise<Weather> {
    const city = import.meta.env.VITE_WEATHER_CITY ?? "New York";
    const latitude = import.meta.env.VITE_WEATHER_LATITUDE ?? "40.7128";
    const longitude = import.meta.env.VITE_WEATHER_LONGITUDE ?? "-74.0060";

    const response = await axios.get<OpenMeteoResponse>("https://api.open-meteo.com/v1/forecast", {
      params: {
        latitude,
        longitude,
        current: "temperature_2m,weather_code"
      }
    });

    return {
      city,
      condition: weatherCodes[response.data.current.weather_code] ?? "Weather unavailable",
      temperature: response.data.current.temperature_2m,
      unit: response.data.current_units.temperature_2m
    };
  }
};
