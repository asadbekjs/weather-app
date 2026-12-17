import { createFileRoute } from "@tanstack/react-router";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { CityCollection } from "@/components/weather/city-collection";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [
      { title: "Favorite Cities — WeatherNow" },
      {
        name: "description",
        content: "See live weather at a glance for all your favorite cities, saved on your device.",
      },
      { property: "og:title", content: "Favorite Cities — WeatherNow" },
      {
        property: "og:description",
        content: "Quick weather updates for the places that matter to you.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Favorites,
});

function Favorites() {
  return (
    <main className="mx-auto min-h-[70vh] max-w-[1400px] px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <CityCollection type="favorites" />
    </main>
  );
}
