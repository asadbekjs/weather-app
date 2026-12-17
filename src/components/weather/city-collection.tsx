import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Clock3, CloudOff, Heart, MapPin, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { WeatherIcon } from "@/components/weather/weather-icon";
import { useWeather } from "@/lib/weather-context";
import { cityLocationLabel, formatTemperature, getWeatherDescription } from "@/lib/weather";
import { weatherQueryOptions } from "@/services/weatherApi";
import type { City } from "@/types/weather";

function CityWeatherCard({
  city,
  onOpen,
  onRemove,
}: {
  city: City;
  onOpen: () => void;
  onRemove?: () => void;
}) {
  const { unit } = useWeather();
  const weatherQuery = useQuery(weatherQueryOptions(city));
  const weather = weatherQuery.data;

  return (
    <Card className="group relative overflow-hidden rounded-3xl border-border/70 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
      <button
        type="button"
        onClick={onOpen}
        className="block w-full p-5 text-left sm:p-6"
        aria-label={`View weather for ${city.name}`}
      >
        <div className="flex items-start justify-between gap-4 pr-8">
          <div className="min-w-0">
            <h2 className="truncate font-display text-xl font-bold">{city.name}</h2>
            <p className="mt-1 truncate text-xs text-muted-foreground">{cityLocationLabel(city)}</p>
          </div>
          {weather ? (
            <WeatherIcon
              code={weather.current.weatherCode}
              isDay={weather.current.isDay}
              size={36}
              className="text-primary"
            />
          ) : null}
        </div>

        {weatherQuery.isPending ? (
          <div className="mt-7 space-y-3">
            <Skeleton className="h-12 w-28" />
            <Skeleton className="h-4 w-36" />
          </div>
        ) : weatherQuery.isError || !weather ? (
          <div className="mt-7 flex items-center gap-2 text-sm text-muted-foreground">
            <CloudOff className="size-4" /> Weather unavailable
          </div>
        ) : (
          <div className="mt-6">
            <p className="font-display text-5xl font-semibold tracking-[-0.05em]">
              {formatTemperature(weather.current.temperature, unit, true)}
            </p>
            <p className="mt-2 text-sm font-medium">
              {getWeatherDescription(weather.current.weatherCode, weather.current.isDay)}
            </p>
            <div className="mt-5 flex items-center justify-between gap-3 border-t pt-4 text-xs text-muted-foreground">
              <span>
                H:{" "}
                {formatTemperature(
                  weather.daily[0]?.temperatureMax ?? weather.current.temperature,
                  unit,
                )}{" "}
                · L:{" "}
                {formatTemperature(
                  weather.daily[0]?.temperatureMin ?? weather.current.temperature,
                  unit,
                )}
              </span>
              <span className="flex items-center gap-1 font-medium text-primary">
                View <ArrowRight className="size-3" />
              </span>
            </div>
          </div>
        )}
      </button>
      {onRemove ? (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`Remove ${city.name} from favorites`}
          onClick={onRemove}
          className="absolute top-4 right-4 size-8 rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        >
          <Trash2 />
        </Button>
      ) : null}
    </Card>
  );
}

export function CityCollection({ type }: { type: "favorites" | "recent" }) {
  const { favorites, recentSearches, selectCity, removeFavorite, clearRecentSearches } =
    useWeather();
  const navigate = useNavigate();
  const cities = type === "favorites" ? favorites : recentSearches;
  const isFavorites = type === "favorites";

  function openCity(city: City) {
    selectCity(city);
    void navigate({ to: "/" });
  }

  return (
    <div className="animate-fade-up">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            {isFavorites ? "Your saved places" : "Pick up where you left off"}
          </p>
          <h1 className="font-display text-3xl font-bold tracking-[-0.035em] sm:text-4xl">
            {isFavorites ? "Favorite cities" : "Recent searches"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {isFavorites
              ? "Live weather for the places that matter to you."
              : "Your eight latest city searches, saved on this device."}
          </p>
        </div>
        {!isFavorites && cities.length > 0 ? (
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              clearRecentSearches();
              toast.success("Recent searches cleared");
            }}
            className="rounded-xl"
          >
            <Trash2 /> Clear history
          </Button>
        ) : null}
      </div>

      {cities.length === 0 ? (
        <Card className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border-dashed bg-card/60 p-8 text-center shadow-soft">
          <span className="flex size-20 items-center justify-center rounded-3xl bg-primary/10 text-primary">
            {isFavorites ? <Heart className="size-9" /> : <Clock3 className="size-9" />}
          </span>
          <h2 className="mt-6 font-display text-2xl font-bold">
            {isFavorites ? "No favorite cities yet" : "No recent searches"}
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
            {isFavorites
              ? "Search for a city and tap the heart on its weather panel to keep it close."
              : "Cities you search for will appear here for quick access next time."}
          </p>
          <Button onClick={() => void navigate({ to: "/" })} className="mt-6 rounded-xl px-5">
            <Search /> Find a city
          </Button>
        </Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {cities.map((city) => (
            <CityWeatherCard
              key={city.id}
              city={city}
              onOpen={() => openCity(city)}
              {...(isFavorites
                ? {
                    onRemove: () => {
                      removeFavorite(city.id);
                      toast.success(`${city.name} removed from favorites`);
                    },
                  }
                : {})}
            />
          ))}
        </div>
      )}

      <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <MapPin className="size-3.5" /> Saved only on this device
      </div>
    </div>
  );
}
