import { Sunrise, Sunset } from "lucide-react";

import { Card } from "@/components/ui/card";
import { formatTime, getSunProgress } from "@/lib/weather";
import type { WeatherData } from "@/types/weather";

export function SunCycleCard({ weather }: { weather: WeatherData }) {
  const today = weather.daily[0];
  if (!today) return null;
  const progress = getSunProgress(weather.current.time, today.sunrise, today.sunset);
  const sunX = 20 + 260 * progress;
  const sunY = 100 - 80 * Math.sin(Math.PI * progress);

  return (
    <Card className="flex min-h-[340px] flex-col rounded-3xl border-border/70 p-6 shadow-soft sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            Sun cycle
          </p>
          <h2 className="mt-2 font-display text-xl font-bold">Sunrise & sunset</h2>
        </div>
        <span className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground">
          {weather.timezoneAbbreviation}
        </span>
      </div>

      <div className="relative my-5 flex flex-1 items-center justify-center overflow-hidden">
        <svg
          viewBox="0 0 300 120"
          className="w-full max-w-xs overflow-visible"
          role="img"
          aria-label={`Sun position for ${cityTime(weather.current.time)}`}
        >
          <path
            d="M20 100 Q150 -40 280 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="5 7"
            className="text-border"
          />
          <line x1="10" x2="290" y1="100" y2="100" stroke="currentColor" className="text-border" />
          <circle cx={sunX} cy={sunY} r="15" className="fill-accent/15" />
          <circle cx={sunX} cy={sunY} r="8" className="fill-accent" />
          <circle cx="20" cy="100" r="3" className="fill-muted-foreground" />
          <circle cx="280" cy="100" r="3" className="fill-muted-foreground" />
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-secondary/70 p-4">
          <Sunrise className="mb-3 size-5 text-accent" />
          <p className="text-xs text-muted-foreground">Sunrise</p>
          <p className="mt-1 font-display text-lg font-bold">{formatTime(today.sunrise)}</p>
        </div>
        <div className="rounded-2xl bg-secondary/70 p-4">
          <Sunset className="mb-3 size-5 text-primary" />
          <p className="text-xs text-muted-foreground">Sunset</p>
          <p className="mt-1 font-display text-lg font-bold">{formatTime(today.sunset)}</p>
        </div>
      </div>
    </Card>
  );
}

function cityTime(value: string) {
  return value.split("T")[1] ?? value;
}
