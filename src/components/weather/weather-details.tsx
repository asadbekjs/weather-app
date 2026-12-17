import { Droplets, Eye, Gauge, Navigation, Sun, Wind, type LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";
import { formatVisibility, formatWindDirection, getUvIndexMeta } from "@/lib/weather";
import type { WeatherData } from "@/types/weather";

interface DetailCardProps {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
  progress: number;
  iconClassName: string;
}

function DetailCard({
  label,
  value,
  description,
  icon: Icon,
  progress,
  iconClassName,
}: DetailCardProps) {
  return (
    <Card className="group rounded-3xl border-border/70 p-5 shadow-soft transition-transform duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {label}
        </p>
        <span
          className={`flex size-9 items-center justify-center rounded-xl bg-secondary ${iconClassName}`}
        >
          <Icon className="size-4" />
        </span>
      </div>
      <p className="mt-4 font-display text-2xl font-bold tracking-tight">{value}</p>
      <p className="mt-1 min-h-8 text-xs leading-4 text-muted-foreground">{description}</p>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        className="mt-4 h-1.5 overflow-hidden rounded-full bg-secondary"
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </Card>
  );
}

export function WeatherDetails({ weather }: { weather: WeatherData }) {
  const { current } = weather;
  const uv = getUvIndexMeta(current.uvIndex);
  const details: DetailCardProps[] = [
    {
      label: "Humidity",
      value: `${current.humidity}%`,
      description:
        current.humidity > 70 ? "The air feels quite humid" : "Comfortable moisture level",
      icon: Droplets,
      progress: current.humidity,
      iconClassName: "text-primary",
    },
    {
      label: "Wind",
      value: `${Math.round(current.windSpeed)} km/h`,
      description: `From ${formatWindDirection(current.windDirection)} · ${Math.round(current.windDirection)}°`,
      icon: Wind,
      progress: Math.min(100, (current.windSpeed / 80) * 100),
      iconClassName: "text-primary",
    },
    {
      label: "UV index",
      value: `${current.uvIndex.toFixed(1)} · ${uv.label}`,
      description: uv.advice,
      icon: Sun,
      progress: Math.min(100, (current.uvIndex / 11) * 100),
      iconClassName: "text-accent",
    },
    {
      label: "Pressure",
      value: `${Math.round(current.pressure)} hPa`,
      description:
        current.pressure >= 1013 ? "Higher than standard pressure" : "Lower than standard pressure",
      icon: Gauge,
      progress: Math.min(100, Math.max(0, ((current.pressure - 960) / 90) * 100)),
      iconClassName: "text-primary",
    },
    {
      label: "Visibility",
      value: formatVisibility(current.visibility),
      description:
        current.visibility >= 10000 ? "Clear views right now" : "Reduced visibility outdoors",
      icon: Eye,
      progress: Math.min(100, (current.visibility / 20000) * 100),
      iconClassName: "text-primary",
    },
  ];

  return (
    <section aria-labelledby="weather-details-title">
      <div className="mb-4 flex items-center gap-2">
        <Navigation className="size-4 text-primary" />
        <h2 id="weather-details-title" className="font-display text-lg font-bold">
          Weather details
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {details.map((detail) => (
          <DetailCard key={detail.label} {...detail} />
        ))}
      </div>
    </section>
  );
}
