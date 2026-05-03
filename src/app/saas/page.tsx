import { saasProducts, STREAM_META } from "@/lib/data";

export default function SaasPage() {
  const totalMrr = saasProducts.reduce((a, p) => a + p.mrr, 0);
  const totalSubscribers = saasProducts.reduce((a, p) => a + p.subscribers, 0);
  const arr = totalMrr * 12;

  return (
    <div className="p-8 max-w-5xl">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">{STREAM_META.saas.icon}</span>
        <div>
          <h1 className="text-2xl font-bold text-white">SaaS & Abonnements</h1>
          <p className="text-white/40 text-sm">{STREAM_META.saas.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6 mb-8">
        {[
          { label: "MRR (Revenus récurrents)", value: `${totalMrr.toLocaleString("fr-FR")} €`, color: "#ec4899" },
          { label: "ARR (Annualisé)", value: `${arr.toLocaleString("fr-FR")} €`, color: "#f9a8d4" },
          { label: "Abonnés actifs", value: `${totalSubscribers}`, color: "#fff" },
          { label: "Produits SaaS", value: `${saasProducts.length}`, color: "#a78bfa" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5">
            <div className="text-xs text-white/40 uppercase tracking-wider mb-1">{s.label}</div>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="space-y-4 mb-8">
        {saasProducts.map((p) => (
          <div key={p.id} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-white mb-1">{p.name}</h3>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-white/40">{p.plan}</span>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${p.status === "Croissance" ? "bg-pink-500/10 text-pink-400 border-pink-500/20" : "bg-blue-500/10 text-blue-400 border-blue-500/20"}`}>
                    {p.status}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-pink-400">{p.mrr.toLocaleString("fr-FR")} €/mois</div>
                <div className="text-xs text-white/30">{p.subscribers} abonnés</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-xl bg-white/[0.03] p-3">
                <div className="text-xs text-white/40 mb-1">Croissance</div>
                <div className="text-lg font-bold text-emerald-400">+{p.growth}%</div>
              </div>
              <div className="rounded-xl bg-white/[0.03] p-3">
                <div className="text-xs text-white/40 mb-1">Churn rate</div>
                <div className="text-lg font-bold text-red-400">{p.churn}%</div>
              </div>
              <div className="rounded-xl bg-white/[0.03] p-3">
                <div className="text-xs text-white/40 mb-1">ARR</div>
                <div className="text-lg font-bold text-pink-300">{(p.mrr * 12).toLocaleString("fr-FR")} €</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
          <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">
            Métriques SaaS clés
          </h2>
          <div className="space-y-3">
            {[
              { metric: "LTV (Valeur client)", formula: "MRR / Churn", target: "> 300 €" },
              { metric: "CAC (Coût acquisition)", formula: "Dépenses mkt / Nouveaux clients", target: "< LTV/3" },
              { metric: "Ratio LTV/CAC", formula: "LTV ÷ CAC", target: "> 3x" },
              { metric: "Payback period", formula: "CAC / MRR par client", target: "< 12 mois" },
            ].map((m) => (
              <div key={m.metric} className="py-2 border-b border-white/[0.04]">
                <div className="flex justify-between mb-0.5">
                  <span className="text-xs text-white/80">{m.metric}</span>
                  <span className="text-xs text-pink-400 font-semibold">{m.target}</span>
                </div>
                <div className="text-xs text-white/30">{m.formula}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
          <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">
            Idées de produits SaaS
          </h2>
          <div className="space-y-3">
            {[
              { name: "Outil de veille concurrentielle", mrr: "2000-8000€", difficulty: "Moyenne" },
              { name: "Générateur de contenu IA", mrr: "1000-5000€", difficulty: "Basse" },
              { name: "Dashboard analytics YouTube", mrr: "500-3000€", difficulty: "Basse" },
              { name: "CRM pour freelances", mrr: "1500-6000€", difficulty: "Haute" },
            ].map((idea) => (
              <div key={idea.name} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                <div>
                  <div className="text-xs text-white/80">{idea.name}</div>
                  <div className="text-xs text-pink-400">MRR potentiel : {idea.mrr}</div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${idea.difficulty === "Basse" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : idea.difficulty === "Moyenne" ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"}`}>
                  {idea.difficulty}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
