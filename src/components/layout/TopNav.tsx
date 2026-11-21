"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldAlert, Activity, Wifi, Terminal, Clock } from "lucide-react";

export const TopNav: React.FC = () => {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          timeZoneName: "short",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="no-print border-b border-slate-800 bg-slate-900 sticky top-0 z-50">
      {/* Top Banner Bar */}
      <div className="flex items-center justify-between px-4 py-2 text-xs border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <Link href="/dashboard" className="flex items-center space-x-2 group">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="font-bold tracking-wider text-emerald-400 font-mono text-sm uppercase group-hover:text-cyan-400 transition-colors">
              SENTINEL<span className="text-slate-100">HTB</span>
            </span>
          </Link>
          <span className="text-slate-700">|</span>
          <span className="text-slate-400 hidden sm:inline tracking-wider font-mono text-[11px]">
            INSTITUTIONAL MARKET MANIPULATION SURVEILLANCE
          </span>
        </div>

        <div className="flex items-center space-x-4 font-mono text-slate-400">
          <div className="flex items-center space-x-1.5 text-emerald-400">
            <Wifi className="w-3.5 h-3.5" />
            <span className="text-[11px] font-semibold">FEED ONLINE (12ms)</span>
          </div>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <div className="hidden sm:flex items-center space-x-1.5 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[11px]">{time || "23:02:11 UTC"}</span>
          </div>
        </div>
      </div>

      {/* Ticker Tape Alert Marquee */}
      <div className="bg-slate-950 px-4 py-1.5 flex items-center overflow-x-hidden text-[11px] font-mono border-b border-slate-800">
        <div className="flex items-center space-x-2 mr-4 shrink-0 text-amber-400 font-bold">
          <ShieldAlert className="w-3.5 h-3.5 animate-bounce" />
          <span>ACTIVE SURVEILLANCE ALERTS:</span>
        </div>

        <div className="flex items-center space-x-6 animate-none overflow-x-auto whitespace-nowrap text-slate-300">
          <span className="inline-flex items-center space-x-1.5 bg-red-950 text-red-400 px-2 py-0.5 rounded border border-red-900/50">
            <span className="font-bold">$NXTC</span>
            <span>+890% Social Surge</span>
            <span className="text-red-300 font-semibold">[Bot Score: 94.2%]</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 bg-amber-950 text-amber-400 px-2 py-0.5 rounded border border-amber-900/50">
            <span className="font-bold">$MEMX</span>
            <span>142% Borrow Fee CTB</span>
            <span className="text-amber-300 font-semibold">[HTB Squeeze Alert]</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 bg-red-950 text-red-400 px-2 py-0.5 rounded border border-red-900/50">
            <span className="font-bold">$BIOT</span>
            <span>11.6x Volume Anomaly</span>
            <span className="text-red-300 font-semibold">[Form 4 Dispositions]</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/50">
            <span className="font-bold">$CYBR</span>
            <span>Organic Discourse Stable</span>
            <span className="text-emerald-300 font-semibold">[0.85% CTB]</span>
          </span>
        </div>
      </div>
    </header>
  );
};
