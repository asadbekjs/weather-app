import { queryOptions } from "@tanstack/react-query";

import { GEOCODING_CACHE_TIME } from "@/lib/constants";
import type { City } from "@/types/weather";

interface GeocodingResponse {
  results?: Array<{
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
    country_code?: string;
    admin1?: string;
    timezone?: string;
  }>;
}

export function geocodingQueryOptions(query: string) {
  const normalizedQuery = query.trim();
  return queryOptions({
    queryKey: ["geocoding", normalizedQuery.toLocaleLowerCase()],
    queryFn: () => searchCities(normalizedQuery),
    enabled: normalizedQuery.length >= 2,
    staleTime: GEOCODING_CACHE_TIME,
    gcTime: GEOCODING_CACHE_TIME * 2,
  });
}

async function searchCities(query: string): Promise<City[]> {
  const params = new URLSearchParams({
    name: query,
    count: "6",
    language: "en",
    format: "json",
  });

  let response: Response;
  try {
    response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params.toString()}`);
  } catch {
    throw new Error("City search is unavailable while you’re offline.");
  }

  if (!response.ok) {
    throw new Error("City search is temporarily unavailable. Please try again.");
  }

  const data = (await response.json()) as GeocodingResponse;
  return (data.results ?? []).map((result) => ({
    id: String(result.id),
    name: result.name,
    country: result.country ?? result.country_code ?? "",
    ...(result.admin1 ? { admin1: result.admin1 } : {}),
    latitude: result.latitude,
    longitude: result.longitude,
    ...(result.timezone ? { timezone: result.timezone } : {}),
  }));
}
