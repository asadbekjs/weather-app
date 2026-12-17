import { createFileRoute } from "@tanstack/react-router";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { WeatherDashboard } from "@/components/weather/weather-dashboard";
import { DashboardSkeleton } from "@/components/weather/weather-states";
import { DEFAULT_CITY } from "@/lib/constants";
import { weatherQueryOptions } from "@/services/weatherApi";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WeatherNow — Live Weather & 7-Day Forecast" },
      {
        name: "description",
        content:
          "Search live weather worldwide with current conditions, hourly forecasts, and a clear 7-day outlook.",
      },
      { property: "og:title", content: "WeatherNow — Live Weather & 7-Day Forecast" },
      {
        property: "og:description",
        content: "Beautiful, live weather for every place that matters.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: async ({ context }) => {
    await context.queryClient
      .ensureQueryData(weatherQueryOptions(DEFAULT_CITY))
      .catch(() => undefined);
  },
  pendingComponent: DashboardSkeleton,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Index,
});

function Index() {
  return (
    <main className="mx-auto min-h-[70vh] max-w-[1400px] px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <WeatherDashboard />
    </main>
  );
}
