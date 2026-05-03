import { affiliateLinks, STREAM_META } from "@/lib/data";

function ConversionBar({ rate }: { rate: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${Math.min(rate * 5, 100)}%`, background: STREAM_META.affiliation.color }}
        />
      </div>
      <span className="text-xs text-white/50 w-10 text-right">{rate}%</span>
    </div>
  );
}

export default function AffiliationPage() {
  const totalCommission = affiliateLinks.reduce((a, l) => a + l.commission, 0);
  const totalClicks = affiliateLinks.reduce((a, l) => a + l.clicks, 0);
  const totalConversions = affiliateLinks.reduce((a, l) => a + l.conversions, 0);
  const avgRate = ((totalConversions / totalClicks) * 100).toFixed(1);

  return (
    <div className="p-8 max-w-5xl">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">{STREAM_META.affiliation.icon}</span>
        <div>
          <h1 className="text-2xl font-bold text-white">Affiliation</h1>
          <p className="text-white/40 text-sm">{STREAM_META.affiliation.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6 mb-8">
        {[
          { label: "Commissions ce mois", value: `${totalCommission.toLocaleString("fr-FR")} €`, color: "#6366f1" },
          { label: "Clics totaux", value: totalClicks.toLocaleString("fr-FR"), color: "#fff" },
          { label: "Conversions", value: totalConversions.toString(), color: "#34d399" },
          { label: "Taux moyen", value: `${avgRate}%`, color: "#f59e0b" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5">
            <div className="text-xs text-white/40 uppercase tracking-wider mb-1">{s.label}</div>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-white/[0.06]">
          <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider">Liens affiliés actifs</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.04]">
              {["Programme", "Clics", "Conversions", "Taux", "Commission"].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs text-white/30 uppercase tracking-wider font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.03]">
            {affiliateLinks.map((link) => (
              <tr key={link.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-white text-sm">{link.name}</div>
                  <div className="text-xs text-white/30">{link.program}</div>
                </td>
                <td className="px-6 py-4 text-sm text-white/70">{link.clicks.toLocaleString("fr-FR")}</td>
                <td className="px-6 py-4 text-sm text-white/70">{link.conversions}</td>
                <td className="px-6 py-4 w-40">
                  <ConversionBar rate={link.rate} />
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-semibold" style={{ color: STREAM_META.affiliation.color }}>
                    {link.commission} €
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
        <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">
          Stratégies pour booster l&apos;affiliation
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {[
            { title: "Contenu de comparaison", desc: "Articles \"meilleur X vs Y\" avec liens affiliés", roi: "Élevé" },
            { title: "Tutoriels vidéo", desc: "Démonstrations de produits avec liens en description", roi: "Très élevé" },
            { title: "Email sequences", desc: "Automatisation email avec recommandations ciblées", roi: "Élevé" },
          ].map((tip) => (
            <div key={tip.title} className="rounded-xl bg-indigo-500/5 border border-indigo-500/15 p-4">
              <div className="text-sm font-semibold text-white mb-1">{tip.title}</div>
              <div className="text-xs text-white/50 mb-3">{tip.desc}</div>
              <div className="text-xs font-medium text-indigo-400">ROI : {tip.roi}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
