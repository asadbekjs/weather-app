import { CalendarDays, Droplets } from "lucide-react";

import { Card } from "@/components/ui/card";
import { WeatherIcon } from "@/components/weather/weather-icon";
import { useWeather } from "@/lib/weather-context";
import {
  formatDay,
  formatShortDate,
  formatTemperature,
  getWeatherDescription,
} from "@/lib/weather";
import type { WeatherData } from "@/types/weather";

export function DailyForecast({ weather }: { weather: WeatherData }) {
  const { unit } = useWeather();
  const minimums = weather.daily.map((day) => day.temperatureMin);
  const maximums = weather.daily.map((day) => day.temperatureMax);
  const weekMin = Math.min(...minimums);
  const weekMax = Math.max(...maximums);
  const range = weekMax - weekMin || 1;

  return (
    <Card className="rounded-3xl border-border/70 p-5 shadow-soft sm:p-7">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-accent/12 text-accent">
          <CalendarDays className="size-5" />
        </span>
        <div>
          <h2 className="font-display text-lg font-bold">7-day forecast</h2>
          <p className="text-xs text-muted-foreground">Plan the week with confidence</p>
        </div>
      </div>
      <ol className="divide-y divide-border/70" aria-label="Seven day weather forecast">
        {weather.daily.map((day, index) => {
          const barWidth = Math.max(8, ((day.temperatureMax - day.temperatureMin) / range) * 100);
          const barLeft = ((day.temperatureMin - weekMin) / range) * (100 - barWidth);
          return (
            <li
              key={day.date}
              className="grid grid-cols-[minmax(0,1.1fr)_auto_minmax(0,1.5fr)] items-center gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.5fr)_auto] sm:gap-5"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{formatDay(day.date, index)}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{formatShortDate(day.date)}</p>
              </div>
              <div
                className="flex items-center gap-2"
                title={getWeatherDescription(day.weatherCode)}
              >
                <WeatherIcon code={day.weatherCode} size={27} className="text-foreground/70" />
                <span className="hidden items-center gap-1 text-xs text-primary md:flex">
                  <Droplets className="size-3" /> {day.precipitationProbability}%
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 text-right text-xs text-muted-foreground">
                  {formatTemperature(day.temperatureMin, unit)}
                </span>
                <span className="relative h-1.5 min-w-12 flex-1 overflow-hidden rounded-full bg-secondary">
                  <span
                    className="absolute h-full rounded-full bg-linear-to-r from-primary to-accent"
                    style={{ left: `${barLeft}%`, width: `${barWidth}%` }}
                  />
                </span>
                <span className="w-8 text-xs font-semibold">
                  {formatTemperature(day.temperatureMax, unit)}
                </span>
              </div>
              <span className="hidden max-w-24 truncate text-right text-xs text-muted-foreground sm:block">
                {getWeatherDescription(day.weatherCode)}
              </span>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
