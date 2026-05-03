"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { revenueStreams, STREAM_META, StreamCategory } from "@/lib/data";

export default function StreamDonut() {
  const totals: Record<string, number> = {};
  revenueStreams.forEach((s) => {
    totals[s.category] = (totals[s.category] ?? 0) + s.monthlyRevenue;
  });

  const data = (Object.keys(totals) as StreamCategory[]).map((key) => ({
    name: STREAM_META[key].label,
    value: totals[key],
    color: STREAM_META[key].color,
  }));

  const total = data.reduce((a, b) => a + b.value, 0);

  return (
    <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
      <h2 className="text-sm font-semibold text-white/70 mb-4 uppercase tracking-wider">
        Répartition des revenus
      </h2>
      <div className="flex items-center gap-6">
        <div className="relative w-40 h-40 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={48} outerRadius={68} paddingAngle={3} dataKey="value">
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: "#12121f", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff", fontSize: 12 }}
                formatter={(v) => [`${v}€`, ""]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className="text-xs text-white/40">Total</div>
            <div className="text-lg font-bold text-white">{total.toLocaleString("fr-FR")}€</div>
          </div>
        </div>
        <div className="flex-1 space-y-2">
          {data.map((d) => (
            <div key={d.name} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: d.color }} />
              <span className="text-xs text-white/60 flex-1">{d.name}</span>
              <span className="text-xs font-semibold text-white">{d.value.toLocaleString("fr-FR")}€</span>
              <span className="text-xs text-white/30 w-10 text-right">
                {Math.round((d.value / total) * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
