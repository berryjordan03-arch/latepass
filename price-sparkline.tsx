import { Area, AreaChart, ResponsiveContainer } from "recharts";

interface PriceSparklineProps {
  data: { date: string; price: number }[];
}

export function PriceSparkline({ data }: PriceSparklineProps) {
  const firstPrice = data[0]?.price ?? 0;
  const lastPrice = data[data.length - 1]?.price ?? 0;
  const isDown = lastPrice < firstPrice;
  const strokeColor = isDown ? "hsl(var(--success))" : "hsl(var(--destructive))";
  const fillColor = isDown ? "hsl(var(--success) / 0.2)" : "hsl(var(--destructive) / 0.2)";

  return (
    <div className="h-10 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`sparkGradient-${isDown}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity={0.3} />
              <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="price"
            stroke={strokeColor}
            strokeWidth={1.5}
            fill={`url(#sparkGradient-${isDown})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
