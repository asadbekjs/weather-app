import { CloudOff, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function DashboardSkeleton() {
  return (
    <div aria-label="Loading live weather" className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <Skeleton className="h-[330px] rounded-3xl lg:col-span-8" />
        <Skeleton className="h-[330px] rounded-3xl lg:col-span-4" />
      </div>
      <Skeleton className="h-64 rounded-3xl" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-40 rounded-3xl" />
        ))}
      </div>
    </div>
  );
}

export function WeatherError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <Card className="flex min-h-80 flex-col items-center justify-center rounded-3xl border-destructive/20 bg-card p-8 text-center shadow-soft">
      <span className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <CloudOff className="size-8" />
      </span>
      <h2 className="font-display text-2xl font-bold">We couldn’t load the weather</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{message}</p>
      <Button onClick={onRetry} className="mt-6 rounded-xl px-5">
        <RefreshCw /> Try again
      </Button>
    </Card>
  );
}
