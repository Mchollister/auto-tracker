import { digitalProducts, STREAM_META } from "@/lib/data";

const typeColor: Record<string, string> = {
  Ebook: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Template: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  Cours: "bg-blue-500/10 text-blue-400 border-blue-500/20",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`text-xs ${i <= Math.round(rating) ? "text-amber-400" : "text-white/20"}`}>★</span>
      ))}
      <span className="text-xs text-white/40 ml-1">{rating}</span>
    </div>
  );
}

export default function DigitalProductsPage() {
  const totalRevenue = digitalProducts.reduce((a, p) => a + p.revenue, 0);
  const totalSales = digitalProducts.reduce((a, p) => a + p.sales, 0);
  const avgPrice = (digitalProducts.reduce((a, p) => a + p.price, 0) / digitalProducts.length).toFixed(0);

  return (
    <div className="p-8 max-w-5xl">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">{STREAM_META["digital-products"].icon}</span>
        <div>
          <h1 className="text-2xl font-bold text-white">Produits Digitaux</h1>
          <p className="text-white/40 text-sm">{STREAM_META["digital-products"].description}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6 mb-8">
        {[
          { label: "Revenus ce mois", value: `${totalRevenue.toLocaleString("fr-FR")} €`, color: "#f59e0b" },
          { label: "Ventes ce mois", value: `${totalSales}`, color: "#fff" },
          { label: "Produits actifs", value: `${digitalProducts.length}`, color: "#34d399" },
          { label: "Prix moyen", value: `${avgPrice} €`, color: "#a78bfa" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5">
            <div className="text-xs text-white/40 uppercase tracking-wider mb-1">{s.label}</div>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {digitalProducts.map((p) => (
          <div key={p.id} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5 hover:bg-white/[0.05] transition-all">
            <div className="flex items-start justify-between mb-3">
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${typeColor[p.type] ?? ""}`}>
                {p.type}
              </span>
              <span className="text-xs text-white/30">{p.platform}</span>
            </div>
            <h3 className="text-sm font-semibold text-white mb-2">{p.name}</h3>
            <StarRating rating={p.rating} />
            <div className="flex items-end justify-between mt-4">
              <div>
                <div className="text-xs text-white/40 mb-0.5">Prix unitaire</div>
                <div className="text-lg font-bold text-amber-400">{p.price} €</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-white/40 mb-0.5">{p.sales} ventes</div>
                <div className="text-xl font-bold text-white">{p.revenue.toLocaleString("fr-FR")} €</div>
              </div>
            </div>
            <div className="mt-3 h-1 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-amber-500"
                style={{ width: `${Math.min((p.revenue / totalRevenue) * 100, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
        <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">
          Idées de produits à créer
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {[
            { name: "Kit de prompts IA", type: "Template", potential: "400-800€/mois" },
            { name: "Formation LinkedIn Growth", type: "Cours", potential: "1000-3000€/mois" },
            { name: "Swipe File Copywriting", type: "Template", potential: "300-600€/mois" },
          ].map((idea) => (
            <div key={idea.name} className="rounded-xl bg-amber-500/5 border border-amber-500/15 p-4">
              <div className="text-sm font-semibold text-white mb-1">{idea.name}</div>
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${typeColor[idea.type] ?? ""}`}>
                {idea.type}
              </span>
              <div className="text-xs text-amber-400 mt-3">Potentiel : {idea.potential}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
