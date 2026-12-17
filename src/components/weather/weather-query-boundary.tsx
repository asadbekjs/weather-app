import { Component, type ReactNode } from "react";
import { QueryErrorResetBoundary, useQueryClient } from "@tanstack/react-query";

import { WeatherError } from "@/components/weather/weather-states";
import { weatherQueryOptions } from "@/services/weatherApi";
import type { City } from "@/types/weather";

interface QueryBoundaryProps {
  children: ReactNode;
  onRetry: () => void;
}

class QueryBoundary extends Component<QueryBoundaryProps, { error: Error | null }> {
  override state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: unknown) {
    return {
      error:
        error instanceof Error
          ? error
          : new Error("The weather service returned an unexpected response."),
    };
  }

  retry = () => {
    this.setState({ error: null });
    this.props.onRetry();
  };

  override render() {
    if (this.state.error) {
      return <WeatherError message={this.state.error.message} onRetry={this.retry} />;
    }
    return this.props.children;
  }
}

export function WeatherQueryBoundary({ city, children }: { city: City; children: ReactNode }) {
  const queryClient = useQueryClient();
  const queryKey = weatherQueryOptions(city).queryKey;

  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <QueryBoundary
          key={`${city.latitude}-${city.longitude}`}
          onRetry={() => {
            reset();
            void queryClient.resetQueries({ queryKey });
          }}
        >
          {children}
        </QueryBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}
