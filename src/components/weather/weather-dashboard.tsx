import { Suspense, useCallback } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ClientOnly } from "@tanstack/react-router";
import { AlertCircle, LocateFixed, LoaderCircle, RefreshCw, X } from "lucide-react";

import { CitySearch } from "@/components/search/city-search";
import { Button } from "@/components/ui/button";
import { CurrentWeatherCard } from "@/components/weather/current-weather-card";
import { DailyForecast } from "@/components/weather/daily-forecast";
import { HourlyForecast } from "@/components/weather/hourly-forecast";
import { SunCycleCard } from "@/components/weather/sun-cycle-card";
import { WeatherDetails } from "@/components/weather/weather-details";
import { WeatherQueryBoundary } from "@/components/weather/weather-query-boundary";
import { DashboardSkeleton } from "@/components/weather/weather-states";
import { useGeolocation } from "@/hooks/use-geolocation";
import { useWeather } from "@/lib/weather-context";
import { weatherQueryOptions } from "@/services/weatherApi";
import type { City } from "@/types/weather";

export function WeatherDashboard() {
  const { selectedCity, selectCity } = useWeather();
  const handleLocation = useCallback((city: City) => selectCity(city, false), [selectCity]);
  const location = useGeolocation(handleLocation);

  return (
    <div className="animate-fade-up">
      <div className="mb-7 grid items-end gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.8fr)]">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Your daily forecast
          </p>
          <h1 className="font-display text-3xl font-bold tracking-[-0.035em] sm:text-4xl">
            Weather, beautifully clear.
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Live conditions and a week ahead, wherever life takes you.
          </p>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
          <ClientOnly fallback={<div className="h-12 rounded-2xl border bg-card shadow-soft" />}>
            <CitySearch onSelect={(city) => selectCity(city)} />
          </ClientOnly>
          <Button
            type="button"
            variant="outline"
            onClick={location.requestLocation}
            disabled={location.isLocating}
            aria-label="Use my location"
            title="Use my location"
            className="size-12 rounded-2xl bg-card shadow-soft hover:text-primary"
          >
            {location.isLocating ? <LoaderCircle className="animate-spin" /> : <LocateFixed />}
          </Button>
        </div>
      </div>

      {location.error ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-foreground"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-accent" />
          <span className="min-w-0 flex-1">{location.error}</span>
          <button
            type="button"
            onClick={location.clearError}
            aria-label="Dismiss location message"
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : null}

      <WeatherQueryBoundary city={selectedCity}>
        <Suspense fallback={<DashboardSkeleton />}>
          <WeatherResults city={selectedCity} />
        </Suspense>
      </WeatherQueryBoundary>
    </div>
  );
}

function WeatherResults({ city }: { city: City }) {
  const weatherQuery = useSuspenseQuery(weatherQueryOptions(city));
  const weather = weatherQuery.data;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <CurrentWeatherCard city={city} weather={weather} />
        </div>
        <div className="lg:col-span-4">
          <SunCycleCard weather={weather} />
        </div>
      </div>

      <HourlyForecast weather={weather} />
      <WeatherDetails weather={weather} />
      <DailyForecast weather={weather} />

      <div className="flex items-center justify-center gap-2 pt-1 text-xs text-muted-foreground">
        <span>Weather data refreshes automatically after 10 minutes.</span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => void weatherQuery.refetch()}
          disabled={weatherQuery.isRefetching}
          className="h-8 rounded-lg px-2 text-xs"
        >
          <RefreshCw className={weatherQuery.isRefetching ? "animate-spin" : ""} /> Refresh now
        </Button>
      </div>
    </div>
  );
}
