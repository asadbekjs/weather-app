import { Link } from "@tanstack/react-router";
import { CloudSun, Heart, History, LayoutDashboard, Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useWeather } from "@/lib/weather-context";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Today", icon: LayoutDashboard },
  { to: "/favorites", label: "Favorites", icon: Heart },
  { to: "/recent", label: "Recent", icon: History },
] as const;

export function AppHeader() {
  const { theme, toggleTheme, unit, setUnit, favorites, hydrated } = useWeather();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-5 gap-y-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="mr-auto flex items-center gap-2.5" aria-label="WeatherNow home">
          <span className="flex size-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-glow">
            <CloudSun className="size-6" strokeWidth={1.8} />
          </span>
          <span className="font-display text-xl font-bold tracking-[-0.04em]">
            Weather<span className="text-primary">Now</span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="order-3 grid w-full grid-cols-3 gap-1 rounded-2xl bg-secondary/70 p-1 md:order-none md:w-auto md:grid-cols-none md:grid-flow-col"
        >
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "bg-card text-foreground shadow-xs" }}
              inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}
              className="relative flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm"
            >
              <item.icon
                className={cn(
                  "size-4",
                  item.to === "/favorites" && hydrated && favorites.length > 0 && "text-primary",
                )}
              />
              {item.label}
              {item.to === "/favorites" && hydrated && favorites.length > 0 ? (
                <span className="flex size-5 items-center justify-center rounded-full bg-primary/12 text-[10px] text-primary">
                  {favorites.length}
                </span>
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Temperature unit"
            className="flex rounded-xl border bg-card p-1 shadow-xs"
          >
            <button
              type="button"
              aria-pressed={unit === "celsius"}
              onClick={() => setUnit("celsius")}
              className={`h-7 rounded-lg px-2.5 text-xs font-semibold transition-colors ${unit === "celsius" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              °C
            </button>
            <button
              type="button"
              aria-pressed={unit === "fahrenheit"}
              onClick={() => setUnit("fahrenheit")}
              className={`h-7 rounded-lg px-2.5 text-xs font-semibold transition-colors ${unit === "fahrenheit" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              °F
            </button>
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            className="size-9 rounded-xl bg-card shadow-xs"
          >
            {theme === "light" ? <Moon /> : <Sun />}
          </Button>
        </div>
      </div>
    </header>
  );
}
