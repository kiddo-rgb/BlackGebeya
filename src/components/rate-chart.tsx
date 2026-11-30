import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { formatClock, formatRate, type HistoryPoint } from "@/lib/market";

type TipProps = {
  active?: boolean;
  payload?: ReadonlyArray<{ value?: number; payload?: HistoryPoint }>;
};

function Tip({ active, payload }: TipProps) {
  if (!active || !payload?.length) return null;
  const point = payload[0];
  if (point?.value == null || point.payload == null) return null;
  return (
    <div className="rounded-lg bg-surface-2 px-3 py-2 shadow-card">
      <p className="text-sm font-semibold tabular-nums text-fg">{formatRate(point.value)} ETB</p>
      <p className="text-xs text-muted">{formatClock(point.payload.t)}</p>
    </div>
  );
}

export function RateChart({ data }: { data: HistoryPoint[] }) {
  const values = data.map((point) => point.usd);
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const pad = Math.max((hi - lo) * 0.35, 0.05);

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="tg-usd-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-teal)" stopOpacity={0.32} />
              <stop offset="100%" stopColor="var(--color-teal)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="t"
            tickFormatter={formatClock}
            tick={{ fill: "var(--color-muted)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            minTickGap={28}
          />
          <YAxis
            domain={[lo - pad, hi + pad]}
            tickFormatter={(value: number) => value.toFixed(1)}
            tick={{ fill: "var(--color-muted)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={48}
          />
          <Tooltip content={<Tip />} cursor={{ stroke: "var(--color-line)" }} />
          <Area
            type="monotone"
            dataKey="usd"
            stroke="var(--color-teal)"
            strokeWidth={2}
            fill="url(#tg-usd-fill)"
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
