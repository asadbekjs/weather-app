import { queryOptions } from "@tanstack/react-query";

import { WEATHER_CACHE_TIME } from "@/lib/constants";
import type { City, WeatherData } from "@/types/weather";

interface OpenMeteoResponse {
  timezone: string;
  timezone_abbreviation: string;
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    is_day: number;
    weather_code: number;
    pressure_msl: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
  };
  hourly: {
    time: string[];
    temperature_2m: Array<number | null>;
    weather_code: Array<number | null>;
    precipitation_probability: Array<number | null>;
    visibility: Array<number | null>;
    uv_index: Array<number | null>;
    is_day: Array<number | null>;
  };
  daily: {
    time: string[];
    weather_code: Array<number | null>;
    temperature_2m_max: Array<number | null>;
    temperature_2m_min: Array<number | null>;
    precipitation_probability_max: Array<number | null>;
    sunrise: string[];
    sunset: string[];
    uv_index_max: Array<number | null>;
  };
}

export function weatherQueryOptions(city: City) {
  return queryOptions({
    queryKey: ["weather", city.latitude.toFixed(4), city.longitude.toFixed(4)],
    queryFn: () => fetchWeather(city),
    staleTime: WEATHER_CACHE_TIME,
    gcTime: WEATHER_CACHE_TIME * 3,
  });
}

export async function fetchWeather(city: City): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "weather_code",
      "pressure_msl",
      "wind_speed_10m",
      "wind_direction_10m",
    ].join(","),
    hourly: [
      "temperature_2m",
      "weather_code",
      "precipitation_probability",
      "visibility",
      "uv_index",
      "is_day",
    ].join(","),
    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "precipitation_probability_max",
      "sunrise",
      "sunset",
      "uv_index_max",
    ].join(","),
    timezone: "auto",
    forecast_days: "8",
  });

  let response: Response;
  try {
    response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
  } catch {
    throw new Error(
      "We couldn’t connect to the weather service. Check your connection and try again.",
    );
  }

  if (!response.ok) {
    throw new Error("Live weather is temporarily unavailable. Please try again shortly.");
  }

  const data = (await response.json()) as OpenMeteoResponse;
  const currentHour = `${data.current.time.slice(0, 13)}:00`;
  const currentHourIndex = Math.max(0, data.hourly.time.indexOf(currentHour));
  const currentVisibility = data.hourly.visibility[currentHourIndex] ?? 0;
  const currentUvIndex = data.hourly.uv_index[currentHourIndex] ?? 0;

  return {
    timezone: data.timezone,
    timezoneAbbreviation: data.timezone_abbreviation,
    fetchedAt: new Date().toISOString(),
    current: {
      time: data.current.time,
      temperature: data.current.temperature_2m,
      feelsLike: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      weatherCode: data.current.weather_code,
      windSpeed: data.current.wind_speed_10m,
      windDirection: data.current.wind_direction_10m,
      pressure: data.current.pressure_msl,
      visibility: currentVisibility,
      uvIndex: currentUvIndex,
      isDay: data.current.is_day === 1,
    },
    hourly: data.hourly.time.map((time, index) => ({
      time,
      temperature: data.hourly.temperature_2m[index] ?? 0,
      weatherCode: data.hourly.weather_code[index] ?? 0,
      precipitationProbability: data.hourly.precipitation_probability[index] ?? 0,
      visibility: data.hourly.visibility[index] ?? 0,
      uvIndex: data.hourly.uv_index[index] ?? 0,
      isDay: data.hourly.is_day[index] === 1,
    })),
    daily: data.daily.time.slice(0, 7).map((date, index) => ({
      date,
      weatherCode: data.daily.weather_code[index] ?? 0,
      temperatureMax: data.daily.temperature_2m_max[index] ?? 0,
      temperatureMin: data.daily.temperature_2m_min[index] ?? 0,
      precipitationProbability: data.daily.precipitation_probability_max[index] ?? 0,
      sunrise: data.daily.sunrise[index] ?? "",
      sunset: data.daily.sunset[index] ?? "",
      uvIndex: data.daily.uv_index_max[index] ?? currentUvIndex,
    })),
  };
}
