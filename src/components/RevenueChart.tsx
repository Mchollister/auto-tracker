"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { monthlyHistory, STREAM_META, StreamCategory } from "@/lib/data";

const streams = Object.keys(STREAM_META) as StreamCategory[];

export default function RevenueChart() {
  return (
    <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
      <h2 className="text-sm font-semibold text-white/70 mb-4 uppercase tracking-wider">
        Évolution mensuelle par source
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={monthlyHistory} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <defs>
            {streams.map((s) => (
              <linearGradient key={s} id={`grad-${s}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={STREAM_META[s].color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={STREAM_META[s].color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}€`} />
          <Tooltip
            contentStyle={{ background: "#12121f", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }}
            formatter={(value, name) => [`${value}€`, STREAM_META[name as StreamCategory]?.label ?? String(name)]}
          />
          <Legend
            formatter={(value) => STREAM_META[value as StreamCategory]?.label ?? value}
            wrapperStyle={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}
          />
          {streams.map((s) => (
            <Area
              key={s}
              type="monotone"
              dataKey={s}
              stackId="1"
              stroke={STREAM_META[s].color}
              fill={`url(#grad-${s})`}
              strokeWidth={1.5}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
