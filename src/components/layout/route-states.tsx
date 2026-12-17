import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { CloudOff, MapPinOff, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <main className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <CloudOff className="size-12 text-primary" />
      <h1 className="mt-5 font-display text-3xl font-bold">This forecast didn’t load</h1>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Check your connection and try again. Your saved cities and preferences are still safe.
      </p>
      <Button
        className="mt-6 rounded-xl"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        <RefreshCw /> Try again
      </Button>
    </main>
  );
}

export function RouteNotFound() {
  return (
    <main className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <MapPinOff className="size-12 text-primary" />
      <h1 className="mt-5 font-display text-3xl font-bold">This place isn’t on our map</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        The page may have moved. Head back to today’s weather.
      </p>
      <Button asChild className="mt-6 rounded-xl">
        <Link to="/">Back to WeatherNow</Link>
      </Button>
    </main>
  );
}
