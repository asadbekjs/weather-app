import { createContext, useContext } from "react";

import type { WeatherContextValue } from "@/types/weather";

export const WeatherContext = createContext<WeatherContextValue | null>(null);

export function useWeather() {
  const context = useContext(WeatherContext);
  if (!context) throw new Error("useWeather must be used within WeatherProvider");
  return context;
}
