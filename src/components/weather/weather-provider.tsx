import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";

import { DEFAULT_CITY, STORAGE_KEYS } from "@/lib/constants";
import { WeatherContext } from "@/lib/weather-context";
import type { City, TemperatureUnit, Theme, WeatherContextValue } from "@/types/weather";

function isCity(value: unknown): value is City {
  if (!value || typeof value !== "object") return false;
  const city = value as Record<string, unknown>;
  return (
    typeof city["id"] === "string" &&
    typeof city["name"] === "string" &&
    typeof city["country"] === "string" &&
    typeof city["latitude"] === "number" &&
    typeof city["longitude"] === "number"
  );
}

function readCities(key: string) {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value.filter(isCity) : [];
  } catch {
    return [];
  }
}

function readSelectedCity() {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEYS.selectedCity) ?? "null");
    return isCity(value) ? value : DEFAULT_CITY;
  } catch {
    return DEFAULT_CITY;
  }
}

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [selectedCity, setSelectedCity] = useState<City>(DEFAULT_CITY);
  const [unit, setUnit] = useState<TemperatureUnit>("celsius");
  const [theme, setTheme] = useState<Theme>("light");
  const [favorites, setFavorites] = useState<City[]>([]);
  const [recentSearches, setRecentSearches] = useState<City[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const storedUnit = localStorage.getItem(STORAGE_KEYS.unit);
    const storedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (storedUnit === "celsius" || storedUnit === "fahrenheit") setUnit(storedUnit);
    if (storedTheme === "light" || storedTheme === "dark") setTheme(storedTheme);
    setFavorites(readCities(STORAGE_KEYS.favorites));
    setRecentSearches(readCities(STORAGE_KEYS.recent));
    setSelectedCity(readSelectedCity());
    setHydrated(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    if (hydrated) localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme, hydrated]);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEYS.unit, unit);
  }, [unit, hydrated]);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites, hydrated]);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentSearches));
  }, [recentSearches, hydrated]);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEYS.selectedCity, JSON.stringify(selectedCity));
  }, [selectedCity, hydrated]);

  const selectCity = useCallback((city: City, trackRecent = true) => {
    setSelectedCity(city);
    if (trackRecent) {
      setRecentSearches((current) =>
        [city, ...current.filter((item) => item.id !== city.id)].slice(0, 8),
      );
    }
  }, []);

  const toggleFavorite = useCallback((city: City) => {
    setFavorites((current) =>
      current.some((item) => item.id === city.id)
        ? current.filter((item) => item.id !== city.id)
        : [city, ...current],
    );
  }, []);

  const removeFavorite = useCallback((cityId: string) => {
    setFavorites((current) => current.filter((item) => item.id !== cityId));
  }, []);

  const clearRecentSearches = useCallback(() => setRecentSearches([]), []);
  const isFavorite = useCallback(
    (cityId: string) => favorites.some((city) => city.id === cityId),
    [favorites],
  );
  const toggleTheme = useCallback(
    () => setTheme((current) => (current === "light" ? "dark" : "light")),
    [],
  );

  const value = useMemo<WeatherContextValue>(
    () => ({
      selectedCity,
      unit,
      theme,
      favorites,
      recentSearches,
      hydrated,
      setUnit,
      toggleTheme,
      selectCity,
      toggleFavorite,
      removeFavorite,
      clearRecentSearches,
      isFavorite,
    }),
    [
      selectedCity,
      unit,
      theme,
      favorites,
      recentSearches,
      hydrated,
      toggleTheme,
      selectCity,
      toggleFavorite,
      removeFavorite,
      clearRecentSearches,
      isFavorite,
    ],
  );

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
}
