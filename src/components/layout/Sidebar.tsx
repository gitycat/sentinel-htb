"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Radar, Calculator, FileText, AlertTriangle, ShieldCheck, Newspaper } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    name: "Live Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    badge: "LIVE",
    badgeColor: "bg-emerald-950 text-emerald-400 border border-emerald-900/50",
  },
  {
    name: "Bot Radar",
    href: "/bot-radar",
    icon: Radar,
    badge: "SYNC SCAN",
    badgeColor: "bg-red-950 text-red-400 border border-red-900/50",
  },
  {
    name: "HTB Risk Engine",
    href: "/risk-engine",
    icon: Calculator,
    badge: "142% CTB",
    badgeColor: "bg-amber-950 text-amber-400 border border-amber-900/50",
  },
  {
    name: "SEC Dossier",
    href: "/dossier",
    icon: FileText,
    badge: "FORM TCR",
    badgeColor: "bg-cyan-950 text-cyan-400 border border-cyan-900/50",
  },
  {
    name: "Market News & Intel",
    href: "/news",
    icon: Newspaper,
    badge: "INTEL",
    badgeColor: "bg-cyan-950 text-cyan-400 border border-cyan-900/50",
  },
];

export const Sidebar: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside className="no-print w-64 shrink-0 border-r border-slate-800 bg-slate-900 p-4 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-80px)]">
      <div className="space-y-6">
        <div>
          <div className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-3 px-2 font-bold">
            Surveillance Modules
          </div>
          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href === "/dashboard" && pathname === "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-mono transition-colors duration-150 border",
                    isActive
                      ? "bg-slate-800 text-emerald-400 border-slate-700 font-semibold"
                      : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/60"
                  )}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className={cn("w-4 h-4 transition-colors duration-150", isActive ? "text-emerald-400" : "text-slate-400 group-hover:text-slate-200")} />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={cn(
                        "text-[9px] px-1.5 py-0.5 rounded border uppercase font-mono tracking-wider",
                        item.badgeColor
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* System Surveillance Metrics Box */}
        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3.5 text-xs font-mono space-y-2.5">
          <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
            <span>ENGINE STATUS</span>
            <span className="text-emerald-400 font-bold flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>ARMED</span>
            </span>
          </div>

          <div className="space-y-1.5 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-400">Tracked Tickers:</span>
              <span className="text-slate-200 font-semibold">1,420</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Coordinated Rings:</span>
              <span className="text-amber-400 font-semibold">18 Active</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">SEC Form 4 Sales:</span>
              <span className="text-red-400 font-semibold">$14.2M / 48h</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer System Disclaimer */}
      <div className="border-t border-slate-800/80 pt-3 text-[10px] font-mono text-slate-400 space-y-1">
        <div className="flex items-center space-x-1.5 text-slate-300">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-semibold">SEC TCR FORM 10b-5</span>
        </div>
        <p className="leading-tight text-slate-400">
          Automated forensic evidence compliant with Title 17 CFR § 240.10b-5.
        </p>
      </div>
    </aside>
  );
};
