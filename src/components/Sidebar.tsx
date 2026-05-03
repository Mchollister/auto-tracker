"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { STREAM_META } from "@/lib/data";

const navItems = [
  { href: "/", label: "Dashboard", icon: "🐙" },
  { href: "/affiliation", label: "Affiliation", icon: STREAM_META.affiliation.icon },
  { href: "/digital-products", label: "Produits Digitaux", icon: STREAM_META["digital-products"].icon },
  { href: "/freelance", label: "Freelance", icon: STREAM_META.freelance.icon },
  { href: "/youtube", label: "YouTube", icon: STREAM_META.youtube.icon },
  { href: "/email-marketing", label: "Email Marketing", icon: STREAM_META["email-marketing"].icon },
  { href: "/dropshipping", label: "Dropshipping", icon: STREAM_META.dropshipping.icon },
  { href: "/saas", label: "SaaS", icon: STREAM_META.saas.icon },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 min-h-screen flex flex-col bg-[#0d0d1a] border-r border-white/[0.06] fixed left-0 top-0 z-40">
      <div className="px-5 py-6 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🐙</span>
          <div>
            <div className="font-bold text-white text-sm">Business Octopus</div>
            <div className="text-xs text-white/40">Multi-revenus en ligne</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${
                isActive
                  ? "bg-indigo-600/20 text-white border border-indigo-500/30"
                  : "text-white/50 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-white/[0.06]">
        <div className="text-xs text-white/25 text-center">
          Mai 2025
        </div>
      </div>
    </aside>
  );
}
