import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AlertCircle, LoaderCircle, MapPin, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce";
import { cityLocationLabel } from "@/lib/weather";
import { geocodingQueryOptions } from "@/services/geocodingApi";
import type { City } from "@/types/weather";

export function CitySearch({ onSelect }: { onSelect: (city: City) => void }) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const debouncedQuery = useDebounce(query, 400);
  const search = useQuery(geocodingQueryOptions(debouncedQuery));
  const results = search.data ?? [];

  useEffect(() => {
    setActiveIndex(-1);
  }, [debouncedQuery]);

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  function selectCity(city: City) {
    onSelect(city);
    setQuery("");
    setIsOpen(false);
    setActiveIndex(-1);
  }

  const showResults = isOpen && query.trim().length >= 2;
  const isSearching = query !== debouncedQuery || search.isFetching;

  return (
    <div ref={containerRef} className="relative w-full">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 z-10 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex((current) => Math.min(current + 1, results.length - 1));
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((current) => Math.max(current - 1, 0));
          } else if (event.key === "Enter" && activeIndex >= 0) {
            event.preventDefault();
            const city = results[activeIndex];
            if (city) selectCity(city);
          } else if (event.key === "Escape") {
            setIsOpen(false);
          }
        }}
        role="combobox"
        aria-label="Search for a city"
        aria-autocomplete="list"
        aria-expanded={showResults}
        aria-controls="city-search-results"
        placeholder="Search any city worldwide…"
        autoComplete="off"
        className="h-12 rounded-2xl border-border/80 bg-card pr-11 pl-11 shadow-soft focus-visible:ring-2 focus-visible:ring-primary/30"
      />
      {query ? (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Clear city search"
          onClick={() => {
            setQuery("");
            setIsOpen(false);
          }}
          className="absolute top-1/2 right-2 size-8 -translate-y-1/2 rounded-full text-muted-foreground"
        >
          <X />
        </Button>
      ) : null}

      {showResults ? (
        <div
          id="city-search-results"
          role="listbox"
          aria-label="City suggestions"
          className="absolute top-[calc(100%+0.5rem)] right-0 left-0 z-50 overflow-hidden rounded-2xl border bg-popover p-2 text-popover-foreground shadow-float animate-fade-in"
        >
          {isSearching ? (
            <div className="flex items-center gap-3 px-3 py-4 text-sm text-muted-foreground">
              <LoaderCircle className="size-4 animate-spin text-primary" /> Finding cities…
            </div>
          ) : search.isError ? (
            <div
              role="alert"
              className="flex items-start gap-3 px-3 py-4 text-sm text-muted-foreground"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
              <span>{search.error.message}</span>
            </div>
          ) : results.length === 0 ? (
            <div className="px-3 py-5 text-center text-sm text-muted-foreground">
              No cities found for “{debouncedQuery}”. Try a different spelling.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((city, index) => (
                <li key={city.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={activeIndex === index}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectCity(city)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
                      activeIndex === index
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-accent/70"
                    }`}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <MapPin className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">{city.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {cityLocationLabel(city) || "Worldwide location"}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
