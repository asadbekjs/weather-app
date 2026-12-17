import { ArrowDown, ArrowUp, Heart, MapPin } from "lucide-react";
import { toast } from "sonner";

import { WeatherIcon } from "@/components/weather/weather-icon";
import { Button } from "@/components/ui/button";
import { useWeather } from "@/lib/weather-context";
import {
  cityLocationLabel,
  formatCityDateTime,
  formatTemperature,
  getWeatherDescription,
} from "@/lib/weather";
import type { City, WeatherData } from "@/types/weather";

export function CurrentWeatherCard({ city, weather }: { city: City; weather: WeatherData }) {
  const { unit, toggleFavorite, isFavorite } = useWeather();
  const favorite = isFavorite(city.id);
  const today = weather.daily[0];

  function handleFavorite() {
    toggleFavorite(city);
    toast.success(
      favorite ? `${city.name} removed from favorites` : `${city.name} saved to favorites`,
    );
  }

  return (
    <section
      aria-labelledby="current-location"
      className="weather-glow relative isolate min-h-[340px] overflow-hidden rounded-3xl bg-weather text-weather-foreground shadow-weather"
    >
      <div className="absolute -top-20 -right-16 -z-10 size-72 rounded-full bg-weather-glow/20 blur-3xl" />
      <div className="absolute -bottom-28 left-1/3 -z-10 size-64 rounded-full bg-primary/15 blur-3xl" />
      <div className="flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-weather-muted uppercase">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-weather-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-weather-accent" />
              </span>
              Live conditions
            </div>
            <h2
              id="current-location"
              className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight sm:text-3xl"
            >
              <MapPin className="size-5 shrink-0 text-weather-accent" />
              <span className="truncate">{city.name}</span>
            </h2>
            <p className="mt-1 truncate text-sm text-weather-muted">{cityLocationLabel(city)}</p>
            <p className="mt-2 text-xs text-weather-muted">
              {formatCityDateTime(weather.current.time)}
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={
              favorite ? `Remove ${city.name} from favorites` : `Add ${city.name} to favorites`
            }
            aria-pressed={favorite}
            onClick={handleFavorite}
            className="size-11 shrink-0 rounded-full bg-weather-foreground/8 text-weather-foreground hover:bg-weather-foreground/15 hover:text-weather-foreground"
          >
            <Heart className={favorite ? "fill-current text-weather-accent" : ""} />
          </Button>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <div className="min-w-0">
            <div className="font-display text-7xl font-semibold tracking-[-0.07em] sm:text-8xl">
              {formatTemperature(weather.current.temperature, unit, true)}
            </div>
            <p className="mt-2 text-lg font-medium sm:text-xl">
              {getWeatherDescription(weather.current.weatherCode, weather.current.isDay)}
            </p>
            <p className="mt-1 text-sm text-weather-muted">
              Feels like {formatTemperature(weather.current.feelsLike, unit, true)}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-weather-muted">
              <span className="flex items-center gap-1.5">
                <ArrowUp className="size-4 text-weather-accent" />
                High {formatTemperature(today?.temperatureMax ?? weather.current.temperature, unit)}
              </span>
              <span className="flex items-center gap-1.5">
                <ArrowDown className="size-4 text-primary" />
                Low {formatTemperature(today?.temperatureMin ?? weather.current.temperature, unit)}
              </span>
            </div>
          </div>
          <div className="relative flex size-28 items-center justify-center sm:size-44">
            <div className="absolute inset-3 rounded-full border border-weather-foreground/10" />
            <WeatherIcon
              code={weather.current.weatherCode}
              isDay={weather.current.isDay}
              size={150}
              strokeWidth={1.15}
              className="relative size-20 text-weather-accent sm:size-32"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
