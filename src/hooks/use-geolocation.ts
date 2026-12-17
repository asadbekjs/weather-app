import { useCallback, useState } from "react";

import type { City } from "@/types/weather";

export function useGeolocation(onLocation: (city: City) => void) {
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestLocation = useCallback(() => {
    setError(null);
    if (!("geolocation" in navigator)) {
      setError("Location services aren’t available in this browser. Search for your city instead.");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        onLocation({
          id: `current-${latitude.toFixed(4)}-${longitude.toFixed(4)}`,
          name: "Current location",
          country: "Your device location",
          latitude,
          longitude,
        });
        setIsLocating(false);
      },
      (locationError) => {
        const messages: Record<number, string> = {
          1: "Location permission was denied. Allow it in your browser settings, or search for a city.",
          2: "Your location couldn’t be determined. Please search for your city instead.",
          3: "The location request timed out. Try again or search for your city.",
        };
        setError(
          messages[locationError.code] ?? "We couldn’t access your location. Please try again.",
        );
        setIsLocating(false);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 10 * 60 * 1000 },
    );
  }, [onLocation]);

  return { requestLocation, isLocating, error, clearError: () => setError(null) };
}
