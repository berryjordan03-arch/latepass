import { Loader2, SearchX } from "lucide-react";
import { EventCard } from "./event-card";
import type { EventWithStats } from "@shared/schema";

interface EventListProps {
  events: EventWithStats[];
  priceHistories: Map<string, { date: string; price: number }[]>;
  isLoading: boolean;
  onEventClick: (eventId: string) => void;
}

export function EventList({ events, priceHistories, isLoading, onEventClick }: EventListProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin mb-4" />
        <p className="text-lg">Finding the best deals...</p>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <SearchX className="h-16 w-16 mb-4 opacity-50" />
        <h3 className="text-xl font-display font-semibold mb-2 text-foreground">
          No events found
        </h3>
        <p className="text-center max-w-md">
          Try adjusting your search or filters to find what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          priceHistory={priceHistories.get(event.id)}
          onClick={() => onEventClick(event.id)}
        />
      ))}
    </div>
  );
}
