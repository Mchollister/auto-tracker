import { youtubeStats, STREAM_META } from "@/lib/data";

export default function YoutubePage() {
  const totalRevenue = youtubeStats.adRevenue + youtubeStats.sponsoring;

  return (
    <div className="p-8 max-w-5xl">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">{STREAM_META.youtube.icon}</span>
        <div>
          <h1 className="text-2xl font-bold text-white">YouTube & Contenu</h1>
          <p className="text-white/40 text-sm">{STREAM_META.youtube.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6 mb-8">
        {[
          { label: "Revenus ce mois", value: `${totalRevenue} €`, color: "#ef4444" },
          { label: "Abonnés", value: youtubeStats.subscribers.toLocaleString("fr-FR"), color: "#fff", sub: `+${youtubeStats.subscribersGrowth} ce mois` },
          { label: "Vues ce mois", value: youtubeStats.monthlyViews.toLocaleString("fr-FR"), color: "#f87171" },
          { label: "Heures de watch", value: youtubeStats.watchHours.toLocaleString("fr-FR"), color: "#fca5a5" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5">
            <div className="text-xs text-white/40 uppercase tracking-wider mb-1">{s.label}</div>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            {s.sub && <div className="text-xs text-white/40 mt-1">{s.sub}</div>}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5">
          <h3 className="text-xs text-white/50 uppercase tracking-wider mb-4">Répartition revenus</h3>
          <div className="space-y-3">
            {[
              { label: "Publicités AdSense", amount: youtubeStats.adRevenue, pct: Math.round((youtubeStats.adRevenue / totalRevenue) * 100) },
              { label: "Sponsoring / Partenariats", amount: youtubeStats.sponsoring, pct: Math.round((youtubeStats.sponsoring / totalRevenue) * 100) },
            ].map((r) => (
              <div key={r.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white/70">{r.label}</span>
                  <span className="font-semibold text-white">{r.amount} €</span>
                </div>
                <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-red-500" style={{ width: `${r.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5">
          <h3 className="text-xs text-white/50 uppercase tracking-wider mb-4">Sources de revenus à activer</h3>
          <div className="space-y-2">
            {[
              { source: "Super Chat / Super Thanks", status: "À activer", potential: "+50-200€/mois" },
              { source: "Adhésions à la chaîne", status: "À activer", potential: "+100-400€/mois" },
              { source: "Vente de merch", status: "À activer", potential: "+200-800€/mois" },
              { source: "Shorts Fund", status: "Actif", potential: "+30-80€/mois" },
            ].map((s) => (
              <div key={s.source} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                <div>
                  <div className="text-xs text-white/80">{s.source}</div>
                  <div className="text-xs text-emerald-400">{s.potential}</div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${s.status === "Actif" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-white/5 text-white/30 border-white/10"}`}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.06]">
          <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider">Dernières vidéos</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.04]">
              {["Titre", "Vues", "Likes", "Revenus", "Date"].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs text-white/30 uppercase tracking-wider font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.03]">
            {youtubeStats.videos.map((v) => (
              <tr key={v.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4 text-sm text-white/80 max-w-xs truncate">{v.title}</td>
                <td className="px-6 py-4 text-sm text-white/70">{v.views.toLocaleString("fr-FR")}</td>
                <td className="px-6 py-4 text-sm text-white/70">{v.likes.toLocaleString("fr-FR")}</td>
                <td className="px-6 py-4 text-sm font-semibold text-red-400">{v.revenue} €</td>
                <td className="px-6 py-4 text-xs text-white/30">{v.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
