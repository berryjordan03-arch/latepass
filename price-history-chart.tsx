import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingDown, TrendingUp, Minus } from "lucide-react";
import type { PriceHistory } from "@shared/schema";

interface PriceHistoryChartProps {
  data: PriceHistory[];
  currentLowest: number;
  averagePrice: number;
}

type TimeRange = "7d" | "30d" | "90d" | "all";

export function PriceHistoryChart({ data, currentLowest, averagePrice }: PriceHistoryChartProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>("30d");

  const filterDataByRange = (range: TimeRange) => {
    const now = new Date();
    const daysMap: Record<TimeRange, number> = {
      "7d": 7,
      "30d": 30,
      "90d": 90,
      "all": 365,
    };
    const days = daysMap[range];
    const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    
    return data.filter((item) => new Date(item.date) >= cutoff);
  };

  const filteredData = filterDataByRange(timeRange);
  const chartData = filteredData.map((item) => ({
    date: new Date(item.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    average: item.averagePrice,
    lowest: item.lowestPrice,
    highest: item.highestPrice,
  }));

  const firstPrice = chartData[0]?.lowest ?? 0;
  const lastPrice = chartData[chartData.length - 1]?.lowest ?? 0;
  const priceChange = lastPrice - firstPrice;
  const priceChangePercent = firstPrice > 0 ? ((priceChange / firstPrice) * 100) : 0;
  const trend = priceChange < 0 ? "down" : priceChange > 0 ? "up" : "stable";

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
        <CardTitle className="text-lg font-display">Price History</CardTitle>
        <div className="flex gap-1">
          {(["7d", "30d", "90d", "all"] as TimeRange[]).map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setTimeRange(range)}
              data-testid={`button-range-${range}`}
            >
              {range === "all" ? "All" : range}
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            {trend === "down" ? (
              <TrendingDown className="h-5 w-5 text-success" />
            ) : trend === "up" ? (
              <TrendingUp className="h-5 w-5 text-destructive" />
            ) : (
              <Minus className="h-5 w-5 text-muted-foreground" />
            )}
            <span className={`text-sm font-medium ${
              trend === "down" ? "text-success" : 
              trend === "up" ? "text-destructive" : 
              "text-muted-foreground"
            }`}>
              {trend === "down" ? "-" : trend === "up" ? "+" : ""}
              ${Math.abs(priceChange).toFixed(0)} ({Math.abs(priceChangePercent).toFixed(1)}%)
            </span>
          </div>
          <span className="text-sm text-muted-foreground">
            over the last {timeRange === "all" ? "year" : timeRange.replace("d", " days")}
          </span>
        </div>

        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorLowest" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                className="fill-muted-foreground"
              />
              <YAxis
                tickFormatter={(value) => `$${value}`}
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                className="fill-muted-foreground"
                width={60}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-popover border rounded-md p-3 shadow-lg">
                        <p className="text-sm font-medium mb-1">{label}</p>
                        <p className="text-sm text-muted-foreground">
                          Lowest: <span className="font-semibold text-foreground">${payload[0]?.value}</span>
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Average: <span className="font-semibold text-foreground">${payload[1]?.value}</span>
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <ReferenceLine
                y={averagePrice}
                stroke="hsl(var(--muted-foreground))"
                strokeDasharray="5 5"
                label={{
                  value: `Avg: $${averagePrice.toFixed(0)}`,
                  position: "right",
                  fill: "hsl(var(--muted-foreground))",
                  fontSize: 11,
                }}
              />
              <Area
                type="monotone"
                dataKey="lowest"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorLowest)"
              />
              <Area
                type="monotone"
                dataKey="average"
                stroke="hsl(var(--muted-foreground))"
                strokeWidth={1}
                strokeDasharray="3 3"
                fill="transparent"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t text-sm">
          <div>
            <span className="text-muted-foreground">Current lowest: </span>
            <span className="font-semibold">${currentLowest.toFixed(0)}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Average price: </span>
            <span className="font-semibold">${averagePrice.toFixed(0)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
