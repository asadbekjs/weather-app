import type { City } from "@/types/weather";

export const DEFAULT_CITY: City = {
  id: "tashkent-uz",
  name: "Tashkent",
  country: "Uzbekistan",
  admin1: "Tashkent",
  latitude: 41.2995,
  longitude: 69.2401,
  timezone: "Asia/Tashkent",
};

export const STORAGE_KEYS = {
  unit: "weathernow:unit",
  theme: "weathernow:theme",
  favorites: "weathernow:favorites",
  recent: "weathernow:recent-searches",
  selectedCity: "weathernow:selected-city",
} as const;

export const WEATHER_CACHE_TIME = 10 * 60 * 1000;
export const GEOCODING_CACHE_TIME = 30 * 60 * 1000;
