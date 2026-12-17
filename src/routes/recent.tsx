import { createFileRoute } from "@tanstack/react-router";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { CityCollection } from "@/components/weather/city-collection";

export const Route = createFileRoute("/recent")({
  head: () => ({
    meta: [
      { title: "Recent Searches — WeatherNow" },
      {
        name: "description",
        content: "Return quickly to your recent city weather searches on WeatherNow.",
      },
      { property: "og:title", content: "Recent Searches — WeatherNow" },
      {
        property: "og:description",
        content: "Your latest weather searches, ready when you need them.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Recent,
});

function Recent() {
  return (
    <main className="mx-auto min-h-[70vh] max-w-[1400px] px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <CityCollection type="recent" />
    </main>
  );
}
