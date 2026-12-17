import { CloudSun } from "lucide-react";

export function AppFooter() {
  return (
    <footer className="mt-14 border-t border-border/60">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-4 py-7 text-center text-xs text-muted-foreground sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex items-center gap-2 font-medium text-foreground">
          <CloudSun className="size-4 text-primary" /> WeatherNow
          <span className="font-normal text-muted-foreground">— your sky, simplified.</span>
        </div>
        <p>
          Live weather powered by{" "}
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Open-Meteo
          </a>
        </p>
      </div>
    </footer>
  );
}
