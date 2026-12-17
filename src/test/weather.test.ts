import { QueryClient } from "@tanstack/react-query";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_CITY, GEOCODING_CACHE_TIME, WEATHER_CACHE_TIME } from "@/lib/constants";
import { formatTemperature, getNext24Hours } from "@/lib/weather";
import { geocodingQueryOptions } from "@/services/geocodingApi";
import { fetchWeather, weatherQueryOptions } from "@/services/weatherApi";
import type { HourlyWeather } from "@/types/weather";

afterEach(() => vi.restoreAllMocks());

describe("Temperature units", () => {
  it("converts Celsius to Fahrenheit immediately without changing cached data", () => {
    expect(formatTemperature(0, "fahrenheit", true)).toBe("32°F");
    expect(formatTemperature(21.5, "celsius", true)).toBe("22°C");
  });
});

describe("Hourly forecast", () => {
  it("returns the current hour and the following 23 hours", () => {
    const hourly: HourlyWeather[] = Array.from({ length: 30 }, (_, index) => ({
      time: new Date(Date.UTC(2026, 11, 16, index)).toISOString().slice(0, 16),
      temperature: index,
      weatherCode: 0,
      precipitationProbability: 0,
      visibility: 10000,
      uvIndex: 0,
      isDay: index >= 7 && index < 17,
    }));

    const next24Hours = getNext24Hours(hourly, "2026-12-16T05:15");
    expect(next24Hours).toHaveLength(24);
    expect(next24Hours[0]?.time).toBe("2026-12-16T05:00");
    expect(next24Hours.at(-1)?.time).toBe("2026-12-17T04:00");
  });
});

describe("Open-Meteo caching", () => {
  it("uses coordinates in weather keys and a 10-minute freshness window", () => {
    const options = weatherQueryOptions(DEFAULT_CITY);
    expect(options.queryKey).toEqual(["weather", "41.2995", "69.2401"]);
    expect(options.staleTime).toBe(WEATHER_CACHE_TIME);
  });

  it("uses a 30-minute freshness window for city searches", () => {
    expect(geocodingQueryOptions("Tashkent").staleTime).toBe(GEOCODING_CACHE_TIME);
  });

  it("reuses a fresh weather response instead of making a duplicate request", async () => {
    const providerResponse = {
      timezone: "Asia/Tashkent",
      timezone_abbreviation: "+05",
      current: {
        time: "2026-12-16T12:15",
        temperature_2m: 8,
        relative_humidity_2m: 60,
        apparent_temperature: 6,
        is_day: 1,
        weather_code: 2,
        pressure_msl: 1018,
        wind_speed_10m: 12,
        wind_direction_10m: 90,
      },
      hourly: {
        time: ["2026-12-16T12:00", "2026-12-16T13:00"],
        temperature_2m: [8, 9],
        weather_code: [2, 2],
        precipitation_probability: [10, 20],
        visibility: [12000, 14000],
        uv_index: [2.1, 2.4],
        is_day: [1, 1],
      },
      daily: {
        time: ["2026-12-16"],
        weather_code: [2],
        temperature_2m_max: [10],
        temperature_2m_min: [2],
        precipitation_probability_max: [20],
        sunrise: ["2026-12-16T07:30"],
        sunset: ["2026-12-16T17:00"],
        uv_index_max: [2.4],
      },
    };
    const request = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => providerResponse,
    } as Response);
    const queryClient = new QueryClient();

    const first = await queryClient.fetchQuery(weatherQueryOptions(DEFAULT_CITY));
    const second = await queryClient.fetchQuery(weatherQueryOptions(DEFAULT_CITY));

    expect(request).toHaveBeenCalledTimes(1);
    expect(second).toBe(first);
    expect(first.current.visibility).toBe(12000);
    expect(first.current.uvIndex).toBe(2.1);
  });

  it("maps the matching hourly visibility and UV values", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({
        timezone: "Asia/Tashkent",
        timezone_abbreviation: "+05",
        current: {
          time: "2026-12-16T12:15",
          temperature_2m: 8,
          relative_humidity_2m: 60,
          apparent_temperature: 6,
          is_day: 1,
          weather_code: 2,
          pressure_msl: 1018,
          wind_speed_10m: 12,
          wind_direction_10m: 90,
        },
        hourly: {
          time: ["2026-12-16T11:00", "2026-12-16T12:00"],
          temperature_2m: [7, 8],
          weather_code: [2, 2],
          precipitation_probability: [0, 10],
          visibility: [5000, 12000],
          uv_index: [1, 2.1],
          is_day: [1, 1],
        },
        daily: {
          time: [],
          weather_code: [],
          temperature_2m_max: [],
          temperature_2m_min: [],
          precipitation_probability_max: [],
          sunrise: [],
          sunset: [],
          uv_index_max: [],
        },
      }),
    } as Response);

    const weather = await fetchWeather(DEFAULT_CITY);
    expect(weather.current.visibility).toBe(12000);
    expect(weather.current.uvIndex).toBe(2.1);
  });
});
