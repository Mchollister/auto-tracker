import { emailStats, STREAM_META } from "@/lib/data";

export default function EmailMarketingPage() {
  const totalRevenue = emailStats.campaigns.reduce((a, c) => a + c.revenue, 0);

  return (
    <div className="p-8 max-w-5xl">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">{STREAM_META["email-marketing"].icon}</span>
        <div>
          <h1 className="text-2xl font-bold text-white">Email Marketing</h1>
          <p className="text-white/40 text-sm">{STREAM_META["email-marketing"].description}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6 mb-8">
        {[
          { label: "Revenus ce mois", value: `${totalRevenue} €`, color: "#3b82f6" },
          { label: "Abonnés newsletter", value: emailStats.subscribers.toLocaleString("fr-FR"), color: "#fff" },
          { label: "Taux d'ouverture", value: `${emailStats.openRate}%`, color: "#34d399" },
          { label: "Taux de clic", value: `${emailStats.clickRate}%`, color: "#f59e0b" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5">
            <div className="text-xs text-white/40 uppercase tracking-wider mb-1">{s.label}</div>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-white/[0.06]">
          <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider">Campagnes récentes</h2>
        </div>
        <div className="divide-y divide-white/[0.04]">
          {emailStats.campaigns.map((c) => {
            const openRate = ((c.opened / c.sent) * 100).toFixed(1);
            const clickRate = ((c.clicked / c.sent) * 100).toFixed(1);
            return (
              <div key={c.id} className="px-6 py-5 hover:bg-white/[0.02] transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-sm font-medium text-white mb-1">{c.subject}</div>
                    <div className="text-xs text-white/30">{c.date} · {c.sent.toLocaleString("fr-FR")} envois</div>
                  </div>
                  <div className="text-right">
                    {c.revenue > 0 ? (
                      <span className="text-sm font-bold text-blue-400">{c.revenue} €</span>
                    ) : (
                      <span className="text-xs text-white/30">Pas de promo</span>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-white/40">Ouvertures</span>
                      <span className="text-white/70">{c.opened} ({openRate}%)</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-blue-500" style={{ width: `${openRate}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-white/40">Clics</span>
                      <span className="text-white/70">{c.clicked} ({clickRate}%)</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-cyan-500" style={{ width: `${parseFloat(clickRate) * 5}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
          <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">Séquences automatiques</h2>
          <div className="space-y-2">
            {[
              { name: "Bienvenue (5 emails)", status: "Actif", conversions: 12 },
              { name: "Nurturing hebdo", status: "Actif", conversions: 8 },
              { name: "Upsell produit digital", status: "À créer", conversions: 0 },
              { name: "Récupération abandonnés", status: "À créer", conversions: 0 },
            ].map((s) => (
              <div key={s.name} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                <div>
                  <div className="text-xs text-white/80">{s.name}</div>
                  {s.conversions > 0 && <div className="text-xs text-blue-400">{s.conversions} conv/mois</div>}
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${s.status === "Actif" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-white/5 text-white/30 border-white/10"}`}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
          <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">Stratégie de croissance</h2>
          <div className="space-y-3">
            {[
              { action: "Lead magnet PDF gratuit", impact: "+200 abonnés/mois", priority: "Haute" },
              { action: "Popup exit-intent sur blog", impact: "+80 abonnés/mois", priority: "Moyenne" },
              { action: "Partenariats newsletter", impact: "+150 abonnés/mois", priority: "Haute" },
            ].map((a) => (
              <div key={a.action} className="rounded-xl bg-blue-500/5 border border-blue-500/10 p-3">
                <div className="text-xs font-semibold text-white mb-1">{a.action}</div>
                <div className="flex justify-between">
                  <span className="text-xs text-blue-400">{a.impact}</span>
                  <span className={`text-[10px] ${a.priority === "Haute" ? "text-red-400" : "text-yellow-400"}`}>
                    {a.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
