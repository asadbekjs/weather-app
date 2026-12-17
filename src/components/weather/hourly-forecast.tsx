import { Clock3, Droplets } from "lucide-react";

import { Card } from "@/components/ui/card";
import { WeatherIcon } from "@/components/weather/weather-icon";
import { useWeather } from "@/lib/weather-context";
import { formatHour, formatTemperature, getNext24Hours } from "@/lib/weather";
import type { WeatherData } from "@/types/weather";

export function HourlyForecast({ weather }: { weather: WeatherData }) {
  const { unit } = useWeather();
  const hours = getNext24Hours(weather.hourly, weather.current.time);

  return (
    <Card className="rounded-3xl border-border/70 p-5 shadow-soft sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Clock3 className="size-5" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold">Next 24 hours</h2>
            <p className="text-xs text-muted-foreground">Temperature and chance of precipitation</p>
          </div>
        </div>
        <span className="hidden rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground sm:block">
          Hourly forecast
        </span>
      </div>
      <ol
        className="weather-scrollbar flex snap-x gap-2 overflow-x-auto pb-3"
        aria-label="24 hour weather forecast"
      >
        {hours.map((hour, index) => (
          <li
            key={hour.time}
            className={`flex min-w-[82px] snap-start flex-col items-center rounded-2xl border px-3 py-4 ${
              index === 0 ? "border-primary/25 bg-primary/8" : "border-transparent bg-secondary/45"
            }`}
          >
            <span
              className={`text-xs font-semibold ${index === 0 ? "text-primary" : "text-muted-foreground"}`}
            >
              {index === 0 ? "Now" : formatHour(hour.time)}
            </span>
            <WeatherIcon
              code={hour.weatherCode}
              isDay={hour.isDay}
              size={30}
              className="my-4 text-foreground/75"
            />
            <span className="font-display text-lg font-bold">
              {formatTemperature(hour.temperature, unit)}
            </span>
            <span className="mt-3 flex items-center gap-1 text-[11px] font-medium text-primary">
              <Droplets className="size-3" /> {hour.precipitationProbability}%
            </span>
          </li>
        ))}
      </ol>
    </Card>
  );
}
