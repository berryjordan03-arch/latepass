import { Calendar, MapPin, TrendingDown, TrendingUp, ShieldCheck, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { EventWithStats } from "@shared/schema";
import { PriceSparkline } from "./price-sparkline";

interface EventCardProps {
  event: EventWithStats;
  priceHistory?: { date: string; price: number }[];
  onClick: () => void;
}

export function EventCard({ event, priceHistory, onClick }: EventCardProps) {
  const hasDiscount = event.priceDropPercent && event.priceDropPercent > 0;
  const categoryColors: Record<string, string> = {
    Concerts: "bg-purple-500/20 text-purple-700 dark:text-purple-300",
    Sports: "bg-green-500/20 text-green-700 dark:text-green-300",
    Theater: "bg-amber-500/20 text-amber-700 dark:text-amber-300",
    Comedy: "bg-pink-500/20 text-pink-700 dark:text-pink-300",
    Festivals: "bg-blue-500/20 text-blue-700 dark:text-blue-300",
    Other: "bg-gray-500/20 text-gray-700 dark:text-gray-300",
  };

  return (
    <Card
      className="overflow-visible hover-elevate active-elevate-2 cursor-pointer transition-all duration-200"
      onClick={onClick}
      data-testid={`card-event-${event.id}`}
    >
      <CardContent className="p-0">
        <div className="relative">
          {event.imageUrl ? (
            <div className="aspect-[4/3] bg-muted overflow-hidden rounded-t-md">
              <img
                src={event.imageUrl}
                alt={event.name}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center rounded-t-md">
              <span className="text-4xl font-display font-bold text-primary/30">
                {event.name.charAt(0)}
              </span>
            </div>
          )}
          
          <Badge
            variant="secondary"
            className={`absolute top-3 left-3 ${categoryColors[event.category] || categoryColors.Other}`}
          >
            {event.category}
          </Badge>

          {hasDiscount && (
            <Badge className="absolute top-3 right-3 bg-success text-success-foreground">
              <TrendingDown className="w-3 h-3 mr-1" />
              {event.priceDropPercent}% below avg
            </Badge>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-display font-semibold text-lg mb-2 line-clamp-2" data-testid={`text-event-name-${event.id}`}>
            {event.name}
          </h3>
          
          <div className="flex flex-col gap-1 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="truncate">{event.venue}, {event.city}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0" />
              <span>{event.date} at {event.time}</span>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">From</p>
              <p className="text-2xl font-bold text-foreground" data-testid={`text-price-${event.id}`}>
                ${event.lowestPrice.toFixed(0)}
              </p>
              {event.averagePrice > event.lowestPrice && (
                <p className="text-xs text-muted-foreground">
                  Avg: ${event.averagePrice.toFixed(0)}
                </p>
              )}
            </div>
            
            {priceHistory && priceHistory.length > 1 && (
              <div className="flex-1 max-w-[120px]">
                <PriceSparkline data={priceHistory} />
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-success" />
              <span>{event.ticketCount} listings</span>
            </div>
            <Button size="sm" data-testid={`button-view-event-${event.id}`}>
              View Tickets
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
