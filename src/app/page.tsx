import { revenueStreams, STREAM_META, StreamCategory, monthlyHistory } from "@/lib/data";
import RevenueChart from "@/components/RevenueChart";
import StreamDonut from "@/components/StreamDonut";
import Link from "next/link";

function StatCard({
  label,
  value,
  sub,
  color,
}: {
  label: string;
  value: string;
  sub?: string;
  color?: string;
}) {
  return (
    <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5">
      <div className="text-xs text-white/40 mb-1 uppercase tracking-wider">{label}</div>
      <div className="text-2xl font-bold" style={color ? { color } : { color: "#fff" }}>
        {value}
      </div>
      {sub && <div className="text-xs text-white/40 mt-1">{sub}</div>}
    </div>
  );
}

function statusBadge(status: string) {
  const map: Record<string, string> = {
    active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    growing: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    paused: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    new: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  };
  const labels: Record<string, string> = {
    active: "Actif",
    growing: "Croissance",
    paused: "En pause",
    new: "Nouveau",
  };
  return (
    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${map[status] ?? ""}`}>
      {labels[status] ?? status}
    </span>
  );
}

export default function Dashboard() {
  const totalRevenue = revenueStreams.reduce((a, s) => a + s.monthlyRevenue, 0);
  const avgGrowth =
    revenueStreams.reduce((a, s) => a + s.growth, 0) / revenueStreams.length;

  const prevMonth = monthlyHistory[monthlyHistory.length - 2];
  const prevMonthTotal = prevMonth
    ? (Object.entries(prevMonth)
        .filter(([k]) => k !== "month")
        .reduce((a, [, v]) => a + (v as number), 0))
    : totalRevenue;

  const mvsLastMonth = Math.round(((totalRevenue - prevMonthTotal) / prevMonthTotal) * 100);

  const categorySums: Record<string, number> = {};
  revenueStreams.forEach((s) => {
    categorySums[s.category] = (categorySums[s.category] ?? 0) + s.monthlyRevenue;
  });
  const topCategory = Object.entries(categorySums).sort((a, b) => b[1] - a[1])[0];

  const streamsByCategory: Record<string, typeof revenueStreams> = {};
  revenueStreams.forEach((s) => {
    if (!streamsByCategory[s.category]) streamsByCategory[s.category] = [];
    streamsByCategory[s.category].push(s);
  });

  return (
    <div className="p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Tableau de bord 🐙</h1>
        <p className="text-white/40 text-sm">
          {revenueStreams.length} sources de revenus en ligne · Mai 2025
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Revenus ce mois"
          value={`${totalRevenue.toLocaleString("fr-FR")} €`}
          sub={`${mvsLastMonth >= 0 ? "+" : ""}${mvsLastMonth}% vs mois dernier`}
          color="#a78bfa"
        />
        <StatCard
          label="Sources actives"
          value={`${revenueStreams.filter((s) => s.status !== "paused").length}`}
          sub={`sur ${revenueStreams.length} sources totales`}
        />
        <StatCard
          label="Croissance moyenne"
          value={`+${avgGrowth.toFixed(1)}%`}
          sub="Toutes sources confondues"
          color="#34d399"
        />
        <StatCard
          label="Source n°1"
          value={STREAM_META[topCategory[0] as StreamCategory].label}
          sub={`${topCategory[1].toLocaleString("fr-FR")} €/mois`}
          color={STREAM_META[topCategory[0] as StreamCategory].color}
        />
      </div>

      <div className="grid grid-cols-5 gap-4 mb-8">
        <div className="col-span-3">
          <RevenueChart />
        </div>
        <div className="col-span-2">
          <StreamDonut />
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-white/50 mb-5 uppercase tracking-wider">
          Les 7 tentacules — cliquer pour le détail
        </h2>
        <div className="space-y-6">
          {(Object.keys(streamsByCategory) as StreamCategory[]).map((cat) => (
            <div key={cat}>
              <Link href={`/${cat}`} className="flex items-center gap-2 mb-3 group w-fit">
                <span>{STREAM_META[cat].icon}</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-white/50 group-hover:text-white/80 transition-colors">
                  {STREAM_META[cat].label}
                </span>
                <span className="text-xs text-white/25 group-hover:text-white/50 transition-colors">→</span>
              </Link>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {streamsByCategory[cat].map((s) => (
                  <div
                    key={s.id}
                    className="rounded-xl bg-white/[0.025] border border-white/[0.06] p-4 hover:bg-white/[0.05] hover:border-white/10 transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-xl">{s.icon}</span>
                      {statusBadge(s.status)}
                    </div>
                    <div className="text-sm font-medium text-white/80 mb-2 leading-tight">{s.name}</div>
                    <div className="text-xl font-bold" style={{ color: s.color }}>
                      {s.monthlyRevenue.toLocaleString("fr-FR")} €
                    </div>
                    <div className={`text-xs mt-1 ${s.growth >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                      {s.growth >= 0 ? "▲" : "▼"} {Math.abs(s.growth)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
