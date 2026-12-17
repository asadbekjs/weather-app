export type TemperatureUnit = "celsius" | "fahrenheit";
export type Theme = "light" | "dark";

export interface City {
  id: string;
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

export interface CurrentWeather {
  time: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  weatherCode: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  visibility: number;
  uvIndex: number;
  isDay: boolean;
}

export interface HourlyWeather {
  time: string;
  temperature: number;
  weatherCode: number;
  precipitationProbability: number;
  visibility: number;
  uvIndex: number;
  isDay: boolean;
}

export interface DailyWeather {
  date: string;
  weatherCode: number;
  temperatureMax: number;
  temperatureMin: number;
  precipitationProbability: number;
  sunrise: string;
  sunset: string;
  uvIndex: number;
}

export interface WeatherData {
  timezone: string;
  timezoneAbbreviation: string;
  fetchedAt: string;
  current: CurrentWeather;
  hourly: HourlyWeather[];
  daily: DailyWeather[];
}

export interface WeatherContextValue {
  selectedCity: City;
  unit: TemperatureUnit;
  theme: Theme;
  favorites: City[];
  recentSearches: City[];
  hydrated: boolean;
  setUnit: (unit: TemperatureUnit) => void;
  toggleTheme: () => void;
  selectCity: (city: City, trackRecent?: boolean) => void;
  toggleFavorite: (city: City) => void;
  removeFavorite: (cityId: string) => void;
  clearRecentSearches: () => void;
  isFavorite: (cityId: string) => boolean;
}
