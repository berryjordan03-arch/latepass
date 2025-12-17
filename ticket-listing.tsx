import { ShieldCheck, ShieldAlert, ExternalLink, TrendingDown, TrendingUp, Sparkles, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { TicketWithMarkup, SellerRating } from "@shared/schema";

interface TicketListingProps {
  ticket: TicketWithMarkup;
  sellerRating?: SellerRating;
  averageMarketPrice?: number;
}

export function TicketListing({ ticket, sellerRating, averageMarketPrice }: TicketListingProps) {
  const sourceTypeConfig: Record<string, { icon: typeof ShieldCheck; color: string; label: string }> = {
    official: {
      icon: ShieldCheck,
      color: "text-success",
      label: "Official Venue",
    },
    verified_reseller: {
      icon: ShieldCheck,
      color: "text-blue-500",
      label: "Verified Reseller",
    },
    reseller: {
      icon: ShieldAlert,
      color: "text-warning",
      label: "Reseller",
    },
    individual: {
      icon: ShieldAlert,
      color: "text-muted-foreground",
      label: "Individual Seller",
    },
  };

  const config = sourceTypeConfig[ticket.sourceType] || sourceTypeConfig.reseller;
  const SourceIcon = config.icon;
  const totalPrice = ticket.price + ticket.fees;
  const hasMarkup = ticket.markupAmount && ticket.markupAmount > 0;
  const isGoodDeal = ticket.isBelowAverage;

  const savings = averageMarketPrice ? Math.round(averageMarketPrice - totalPrice) : 0;
  const hasSavings = savings > 0;

  const transparencyScore = sellerRating?.transparencyScore || 0;
  const isHighlyRated = transparencyScore >= 4;

  return (
    <Card className="overflow-visible hover-elevate" data-testid={`card-ticket-${ticket.id}`}>
      <CardContent className="p-4">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <SourceIcon className={`h-4 w-4 ${config.color}`} />
              <span className="text-sm font-medium">{config.label}</span>
              {isHighlyRated && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge variant="secondary" className="gap-1">
                      <Award className="h-3 w-3" />
                      Trusted Seller
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Transparency Score: {transparencyScore.toFixed(1)}/5</p>
                    {sellerRating?.averageMarkup !== null && sellerRating?.averageMarkup !== undefined && (
                      <p>Avg. Markup: {sellerRating.averageMarkup}%</p>
                    )}
                  </TooltipContent>
                </Tooltip>
              )}
              {ticket.sellerRating && !isHighlyRated && (
                <Badge variant="secondary">
                  {ticket.sellerRating.toFixed(1)} rating
                </Badge>
              )}
            </div>
            
            <div className="flex flex-wrap items-baseline gap-2">
              <h4 className="font-semibold">
                Section {ticket.section}
                {ticket.row && <span className="text-muted-foreground"> - Row {ticket.row}</span>}
              </h4>
              <span className="text-sm text-muted-foreground">
                {ticket.quantity} ticket{ticket.quantity > 1 ? "s" : ""} available
              </span>
            </div>
            
            <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
              <span>via {ticket.source}</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="text-right">
              {ticket.originalPrice && ticket.originalPrice < ticket.price && (
                <p className="text-sm text-muted-foreground line-through">
                  Original: ${ticket.originalPrice.toFixed(0)}
                </p>
              )}
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold" data-testid={`text-ticket-price-${ticket.id}`}>
                  ${totalPrice.toFixed(0)}
                </span>
                <span className="text-sm text-muted-foreground">each</span>
              </div>
              <p className="text-xs text-muted-foreground">
                ${ticket.price.toFixed(0)} + ${ticket.fees.toFixed(0)} fees
              </p>
              
              {hasMarkup && (
                <Badge variant="destructive" className="mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +${ticket.markupAmount?.toFixed(0)} markup ({ticket.markupPercent?.toFixed(0)}%)
                </Badge>
              )}
              
              {isGoodDeal && (
                <Badge className="mt-1 bg-success text-success-foreground">
                  <TrendingDown className="w-3 h-3 mr-1" />
                  Below average
                </Badge>
              )}

              {hasSavings && (
                <Badge className="mt-1 bg-primary/10 text-primary gap-1">
                  <Sparkles className="w-3 h-3" />
                  You save ${savings}!
                </Badge>
              )}
            </div>

            <Button className="gap-2" data-testid={`button-buy-ticket-${ticket.id}`}>
              Buy Now
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
