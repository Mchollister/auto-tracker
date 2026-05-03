import { dropshippingProducts, STREAM_META } from "@/lib/data";

export default function DropshippingPage() {
  const totalRevenue = dropshippingProducts.reduce((a, p) => a + p.revenue, 0);
  const totalSold = dropshippingProducts.reduce((a, p) => a + p.sold, 0);
  const avgMargin = (dropshippingProducts.reduce((a, p) => a + p.margin, 0) / dropshippingProducts.length).toFixed(0);

  return (
    <div className="p-8 max-w-5xl">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">{STREAM_META.dropshipping.icon}</span>
        <div>
          <h1 className="text-2xl font-bold text-white">Dropshipping & E-commerce</h1>
          <p className="text-white/40 text-sm">{STREAM_META.dropshipping.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6 mb-8">
        {[
          { label: "CA ce mois", value: `${totalRevenue.toLocaleString("fr-FR")} €`, color: "#8b5cf6" },
          { label: "Commandes", value: `${totalSold}`, color: "#fff" },
          { label: "Marge moyenne", value: `${avgMargin}%`, color: "#34d399" },
          { label: "Produits actifs", value: `${dropshippingProducts.length}`, color: "#a78bfa" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5">
            <div className="text-xs text-white/40 uppercase tracking-wider mb-1">{s.label}</div>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="space-y-4 mb-8">
        <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider">Catalogue produits</h2>
        {dropshippingProducts.map((p) => {
          const profit = (p.price - p.cost) * p.sold;
          return (
            <div key={p.id} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5 hover:bg-white/[0.05] transition-all">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-semibold text-white">{p.name}</span>
                    <span className="text-xs text-white/30">SKU: {p.sku}</span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${p.status === "Top seller" ? "bg-purple-500/10 text-purple-400 border-purple-500/20" : "bg-white/5 text-white/50 border-white/10"}`}>
                      {p.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-4">
                    <div>
                      <div className="text-xs text-white/30 mb-0.5">Prix vente</div>
                      <div className="text-sm font-semibold text-white">{p.price} €</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/30 mb-0.5">Coût fournisseur</div>
                      <div className="text-sm font-semibold text-red-400">{p.cost} €</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/30 mb-0.5">Marge</div>
                      <div className="text-sm font-semibold text-emerald-400">{p.margin}%</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/30 mb-0.5">Ventes</div>
                      <div className="text-sm font-semibold text-white">{p.sold}</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/30 mb-0.5">Profit net</div>
                      <div className="text-sm font-semibold text-purple-400">{profit.toLocaleString("fr-FR")} €</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
          <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">Fournisseurs</h2>
          <div className="space-y-2">
            {[
              { name: "AliExpress", specialty: "Gadgets, accessoires", delay: "15-30j", status: "Actif" },
              { name: "CJ Dropshipping", specialty: "Stocks + livraison rapide", delay: "7-15j", status: "Actif" },
              { name: "Spocket", specialty: "Fournisseurs EU/US", delay: "3-7j", status: "À tester" },
            ].map((f) => (
              <div key={f.name} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                <div>
                  <div className="text-xs text-white/80">{f.name}</div>
                  <div className="text-xs text-white/30">{f.specialty} · {f.delay}</div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${f.status === "Actif" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-white/5 text-white/30 border-white/10"}`}>
                  {f.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
          <h2 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">Canaux de vente</h2>
          <div className="space-y-2">
            {[
              { name: "Shopify Store", revenue: "890 €", status: "Actif" },
              { name: "Amazon FBA", revenue: "—", status: "À explorer" },
              { name: "Etsy", revenue: "—", status: "À explorer" },
              { name: "TikTok Shop", revenue: "—", status: "À explorer" },
            ].map((c) => (
              <div key={c.name} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                <div className="text-xs text-white/80">{c.name}</div>
                <div className="flex items-center gap-3">
                  {c.revenue !== "—" && <span className="text-xs text-purple-400 font-semibold">{c.revenue}</span>}
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${c.status === "Actif" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-white/5 text-white/30 border-white/10"}`}>
                    {c.status}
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
