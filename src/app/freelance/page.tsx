import { freelanceProjects, STREAM_META } from "@/lib/data";

const statusStyle: Record<string, string> = {
  "En cours": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Terminé": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "En attente": "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
};

const typeStyle: Record<string, string> = {
  Dev: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  Copywriting: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
};

export default function FreelancePage() {
  const totalBudget = freelanceProjects.reduce((a, p) => a + p.budget, 0);
  const totalPaid = freelanceProjects.reduce((a, p) => a + p.paid, 0);
  const pending = totalBudget - totalPaid;

  return (
    <div className="p-8 max-w-5xl">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">{STREAM_META.freelance.icon}</span>
        <div>
          <h1 className="text-2xl font-bold text-white">Freelance & Services</h1>
          <p className="text-white/40 text-sm">{STREAM_META.freelance.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6 mb-8">
        {[
          { label: "Encaissé ce mois", value: `${totalPaid.toLocaleString("fr-FR")} €`, color: "#10b981" },
          { label: "En attente paiement", value: `${pending.toLocaleString("fr-FR")} €`, color: "#f59e0b" },
          { label: "Volume total", value: `${totalBudget.toLocaleString("fr-FR")} €`, color: "#fff" },
          { label: "Projets actifs", value: `${freelanceProjects.filter(p => p.status === "En cours").length}`, color: "#60a5fa" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5">
            <div className="text-xs text-white/40 uppercase tracking-wider mb-1">{s.label}</div>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-white/[0.06]">
          <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider">Projets en cours</h2>
        </div>
        <div className="divide-y divide-white/[0.04]">
          {freelanceProjects.map((p) => {
            const progress = p.budget > 0 ? Math.round((p.paid / p.budget) * 100) : 0;
            return (
              <div key={p.id} className="px-6 py-5 hover:bg-white/[0.02] transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-white">{p.project}</span>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${typeStyle[p.type] ?? ""}`}>
                        {p.type}
                      </span>
                    </div>
                    <div className="text-xs text-white/40">Client : {p.client} · Deadline : {p.deadline}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${statusStyle[p.status] ?? ""}`}>
                      {p.status}
                    </span>
                    <div className="text-right">
                      <div className="text-sm font-bold text-white">{p.budget.toLocaleString("fr-FR")} €</div>
                      <div className="text-xs text-white/40">{p.paid} € encaissé</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${progress}%`,
                        background: p.status === "Terminé" ? "#10b981" : "#3b82f6",
                      }}
                    />
                  </div>
                  <span className="text-xs text-white/40 w-8">{progress}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
          <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">
            Tarifs recommandés
          </h2>
          <div className="space-y-3">
            {[
              { service: "Développement web", range: "400–800 €/jour", level: "Senior" },
              { service: "Création landing page", range: "500–1500 €", level: "Projet" },
              { service: "Copywriting article SEO", range: "80–200 €", level: "Article" },
              { service: "Email marketing setup", range: "300–700 €", level: "Setup" },
            ].map((t) => (
              <div key={t.service} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                <div>
                  <div className="text-sm text-white/80">{t.service}</div>
                  <div className="text-xs text-white/30">{t.level}</div>
                </div>
                <span className="text-sm font-semibold text-emerald-400">{t.range}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
          <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">
            Plateformes de mission
          </h2>
          <div className="space-y-3">
            {[
              { name: "Malt", specialty: "Développeurs, designers", status: "Actif" },
              { name: "Upwork", specialty: "International", status: "Actif" },
              { name: "Fiverr", specialty: "Missions courtes", status: "À activer" },
              { name: "ComeUp", specialty: "Freelances FR", status: "À activer" },
            ].map((pl) => (
              <div key={pl.name} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                <div>
                  <div className="text-sm text-white/80">{pl.name}</div>
                  <div className="text-xs text-white/30">{pl.specialty}</div>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${pl.status === "Actif" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-white/5 text-white/30 border-white/10"}`}>
                  {pl.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
