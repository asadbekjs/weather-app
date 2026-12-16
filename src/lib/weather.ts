import type { HourlyWeather, TemperatureUnit } from "@/types/weather";

export function formatTemperature(
  celsius: number,
  unit: TemperatureUnit,
  includeUnit = false,
) {
  const value = unit === "fahrenheit" ? celsius * (9 / 5) + 32 : celsius;
  return `${Math.round(value)}°${includeUnit ? (unit === "celsius" ? "C" : "F") : ""}`;
}

export function getWeatherDescription(code: number, isDay = true) {
  if (code === 0) return isDay ? "Clear sky" : "Clear night";
  if (code === 1) return "Mainly clear";
  if (code === 2) return "Partly cloudy";
  if (code === 3) return "Overcast";
  if (code === 45 || code === 48) return "Foggy";
  if ([51, 53, 55, 56, 57].includes(code)) return "Light drizzle";
  if ([61, 63, 65, 80, 81, 82].includes(code)) return "Rain showers";
  if ([66, 67].includes(code)) return "Freezing rain";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "Snowfall";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Changeable weather";
}

export function formatWindDirection(degrees: number) {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const index = Math.round((((degrees % 360) + 360) % 360) / 45) % directions.length;
  return directions[index] ?? "N";
}

export function getNext24Hours(hourly: HourlyWeather[], currentTime: string) {
  const currentHour = `${currentTime.slice(0, 13)}:00`;
  const currentIndex = hourly.findIndex((hour) => hour.time === currentHour);
  const upcomingIndex = hourly.findIndex((hour) => hour.time >= currentTime);
  const startIndex = currentIndex >= 0 ? currentIndex : Math.max(upcomingIndex, 0);
  return hourly.slice(startIndex, startIndex + 24);
}

function parseLocalIso(value: string) {
  return new Date(`${value}${value.length === 10 ? "T00:00" : ""}:00Z`);
}

export function formatHour(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    hour12: true,
    timeZone: "UTC",
  }).format(parseLocalIso(value));
}

export function formatTime(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  }).format(parseLocalIso(value));
}

export function formatDay(value: string, index: number) {
  if (index === 0) return "Today";
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "UTC",
  }).format(parseLocalIso(value));
}

export function formatShortDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parseLocalIso(value));
}

export function formatCityDateTime(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  }).format(parseLocalIso(value));
}

export function getUvIndexMeta(value: number) {
  if (value < 3) return { label: "Low", advice: "Minimal protection needed" };
  if (value < 6) return { label: "Moderate", advice: "Wear sunscreen outdoors" };
  if (value < 8) return { label: "High", advice: "Seek shade around midday" };
  if (value < 11) return { label: "Very high", advice: "Extra protection required" };
  return { label: "Extreme", advice: "Avoid direct sun exposure" };
}

function minutesFromIso(value: string) {
  const time = value.split("T")[1] ?? "00:00";
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function getSunProgress(current: string, sunrise: string, sunset: string) {
  const start = minutesFromIso(sunrise);
  const end = minutesFromIso(sunset);
  const now = minutesFromIso(current);
  if (end <= start) return 0;
  return Math.min(1, Math.max(0, (now - start) / (end - start)));
}

export function formatVisibility(meters: number) {
  return `${(meters / 1000).toFixed(meters >= 10000 ? 0 : 1)} km`;
}

export function cityLocationLabel(city: { country: string; admin1?: string }) {
  return [city.admin1, city.country].filter(Boolean).join(", ");
}
