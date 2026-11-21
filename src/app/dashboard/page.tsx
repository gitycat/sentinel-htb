"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Activity,
  AlertOctagon,
  TrendingUp,
  DollarSign,
  Filter,
  Radar,
  Calculator,
  FileText,
  Flame,
  Bot,
  ExternalLink,
  ChevronRight,
  ArrowUpDown,
} from "lucide-react";
import { MOCK_TICKERS } from "@/data/mockData";
import { TickerData, RiskLevel } from "@/types";
import { formatCurrency, formatNumber, formatPercent, getRiskBadgeClasses } from "@/lib/utils";
import { TickerTable } from "@/components/dashboard/TickerTable";

export default function DashboardPage() {
  const [selectedRisk, setSelectedRisk] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<keyof TickerData>("botProbabilityScore");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Overview metrics calculations
  const totalMonitored = 1420;
  const activeCampaigns = 18;
  const highRiskCount = MOCK_TICKERS.filter((t) => t.riskLevel === "CRITICAL").length;
  const estimatedDisruptionValue = 428400000;

  // Filter & Sort Suspect Tickers by Threat Level
  const filteredTickers = useMemo(() => {
    return MOCK_TICKERS.filter((t) => {
      const matchesRisk = selectedRisk === "ALL" || t.riskLevel === selectedRisk;
      return matchesRisk;
    }).sort((a, b) => {
      const valA = a[sortBy];
      const valB = b[sortBy];
      if (typeof valA === "number" && typeof valB === "number") {
        return sortOrder === "asc" ? valA - valB : valB - valA;
      }
      return 0;
    });
  }, [selectedRisk, sortBy, sortOrder]);

  const handleSort = (field: keyof TickerData) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Status Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-white uppercase">
              Live Detection Dashboard
            </h1>
            <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-900/50 px-2 py-0.5 rounded font-mono font-bold">
              REAL-TIME MATRIX
            </span>
          </div>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Continuous algorithmic surveillance across equity feeds, dark pool prints, and synchronized Sybil social clusters.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center space-x-2">
          <Link
            href="/bot-radar?ticker=NXTC"
            className="flex items-center space-x-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs px-3.5 py-2 rounded-lg font-mono transition-colors duration-150"
          >
            <Radar className="w-3.5 h-3.5 text-red-400" />
            <span>Bot Radar</span>
          </Link>
          <Link
            href="/risk-engine?ticker=MEMX"
            className="flex items-center space-x-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs px-3.5 py-2 rounded-lg font-mono transition-colors duration-150"
          >
            <Calculator className="w-3.5 h-3.5 text-amber-400" />
            <span>HTB Engine</span>
          </Link>
          <Link
            href="/dossier?ticker=NXTC"
            className="flex items-center space-x-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs px-3.5 py-2 rounded-lg font-mono transition-colors duration-150"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-400" />
            <span>SEC Dossier</span>
          </Link>
        </div>
      </div>

      {/* 4 Primary Overview Metric Cards (Clean Solid Minimalism) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Monitored Tickers */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 relative overflow-hidden group hover:border-slate-700 transition-colors duration-150">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>ACTIVE MONITORED TICKERS</span>
            <Activity className="w-4 h-4 text-emerald-400 group-hover:scale-105 transition-transform duration-150" />
          </div>
          <div className="mt-2.5 flex items-baseline space-x-2">
            <span className="text-2xl font-bold font-mono text-white tracking-tight">
              {totalMonitored.toLocaleString()}
            </span>
            <span className="text-[11px] text-emerald-400 font-mono font-medium">Micro & Small Caps</span>
          </div>
          <div className="mt-2.5 text-[10px] text-slate-400 flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Tick-by-tick order-book ingestion active</span>
          </div>
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
        </div>

        {/* Card 2: Coordinated Campaigns */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 relative overflow-hidden group hover:border-slate-700 transition-colors duration-150">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>FLAGGED CAMPAIGNS</span>
            <Flame className="w-4 h-4 text-amber-400 group-hover:scale-105 transition-transform duration-150" />
          </div>
          <div className="mt-2.5 flex items-baseline space-x-2">
            <span className="text-2xl font-bold font-mono text-amber-400 tracking-tight">
              {activeCampaigns}
            </span>
            <span className="text-[11px] text-amber-300 font-mono font-medium">Active Syndicates</span>
          </div>
          <div className="mt-2.5 text-[10px] text-slate-400 flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Cross-platform astroturfing detected</span>
          </div>
          <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
        </div>

        {/* Card 3: High-Risk Alerts */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 relative overflow-hidden group hover:border-slate-700 transition-colors duration-150">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>HIGH-RISK ALERTS</span>
            <AlertOctagon className="w-4 h-4 text-red-400 group-hover:scale-105 transition-transform duration-150" />
          </div>
          <div className="mt-2.5 flex items-baseline space-x-2">
            <span className="text-2xl font-bold font-mono text-red-400 tracking-tight">
              {highRiskCount}
            </span>
            <span className="text-[11px] text-red-300 font-mono font-medium">Critical Squeeze/Dump</span>
          </div>
          <div className="mt-2.5 text-[10px] text-slate-400 flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            <span>Borrow fee &gt; 80% / Form 4 Dumping</span>
          </div>
          <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
        </div>

        {/* Card 4: Estimated Disruption Value */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 relative overflow-hidden group hover:border-slate-700 transition-colors duration-150">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>ESTIMATED DISRUPTION VALUE</span>
            <DollarSign className="w-4 h-4 text-cyan-400 group-hover:scale-105 transition-transform duration-150" />
          </div>
          <div className="mt-2.5 flex items-baseline space-x-2">
            <span className="text-2xl font-bold font-mono text-cyan-400 tracking-tight">
              ${(estimatedDisruptionValue / 1_000_000).toFixed(1)}M
            </span>
            <span className="text-[11px] text-cyan-300 font-mono font-medium">Capital at Risk</span>
          </div>
          <div className="mt-2.5 text-[10px] text-slate-400 flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>Synthetically inflated retail volume</span>
          </div>
          <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500" />
        </div>
      </div>

      {/* Critical Alert Spotlight Banner (Clean Solid Card) */}
      <div className="bg-slate-900 border border-red-900/50 rounded-lg p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3.5">
          <div className="p-2.5 rounded-lg bg-red-950 text-red-400 border border-red-900/50 shrink-0">
            <AlertOctagon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold font-mono text-red-400 uppercase tracking-wide">
                CRITICAL MANIPULATION SYNDICATE FLAGGED // TICKER: $NXTC
              </span>
              <span className="text-[10px] bg-red-950 text-red-400 border border-red-900/50 px-2 py-0.5 rounded font-mono font-bold">
                SCORE: 94.2%
              </span>
            </div>
            <p className="text-xs font-mono text-slate-300 mt-1.5 leading-relaxed">
              Synchronized 38-account Sybil cluster triggered +890% social surge on $NXTC. CEO & CFO dumped $3.19M in stock (Form 4 filings) into retail volume spike while borrow rate spiked to 88.5% CTB.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 shrink-0 self-end md:self-center">
          <Link
            href="/bot-radar?ticker=NXTC"
            className="text-xs font-mono bg-slate-800 hover:bg-slate-750 text-red-300 border border-red-900/50 px-3.5 py-2 rounded-lg transition-colors duration-150 flex items-center space-x-1.5"
          >
            <span>Scan Copy-Pasta &amp; Timeline</span>
            <ChevronRight className="w-3.5 h-3.5 text-red-400" />
          </Link>
          <Link
            href="/dossier?ticker=NXTC"
            className="text-xs font-mono bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-900/50 px-3.5 py-2 rounded-lg transition-colors duration-150 flex items-center space-x-1.5"
          >
            <span>Open SEC Dossier</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
          </Link>
        </div>
      </div>

      {/* Suspect Tickers Table Section (Solid Clean Card) */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
        {/* Table Controls / Filters Header */}
        <div className="p-4 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-900">
          <div className="flex items-center space-x-2.5">
            <Bot className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-bold font-mono text-white uppercase tracking-wider">
              Real-Time Suspect Tickers Feed
            </h2>
            <span className="text-[10px] text-slate-400 font-mono">
              ({filteredTickers.length} flagged assets)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Threat Level Filter Buttons */}
            <div className="flex items-center space-x-1 bg-slate-950 border border-slate-800 rounded-lg p-1 text-xs font-mono">
              <Filter className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-0.5" />
              {[
                { key: "ALL", label: "All" },
                { key: "CRITICAL", label: "Critical Trap" },
                { key: "ELEVATED", label: "Suspicious" },
                { key: "LOW", label: "Safe" },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setSelectedRisk(key)}
                  className={`px-3 py-1 rounded-lg transition-colors duration-150 text-xs font-mono ${
                    selectedRisk === key
                      ? key === "CRITICAL"
                        ? "bg-red-950 text-red-400 font-semibold border border-red-900/50"
                        : key === "ELEVATED"
                        ? "bg-amber-950 text-amber-400 font-semibold border border-amber-900/50"
                        : key === "LOW"
                        ? "bg-emerald-950 text-emerald-400 font-semibold border border-emerald-900/50"
                        : "bg-slate-800 text-white font-semibold border border-slate-700"
                      : "text-slate-400 hover:text-white border border-transparent"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Data Table Component with Expandable Rows */}
        <TickerTable
          tickers={filteredTickers}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
        />

        {/* Table Footer Summary */}
        <div className="p-3.5 border-t border-slate-800 bg-slate-950 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 font-mono gap-2">
          <div>
            Showing <span className="text-white font-semibold">{filteredTickers.length}</span> of{" "}
            <span className="text-white font-semibold">{MOCK_TICKERS.length}</span> high-priority surveillance targets
          </div>
          <div className="flex items-center space-x-3.5">
            <span className="flex items-center space-x-1.5 text-red-400">
              <span className="w-2 h-2 rounded-full bg-red-400" />
              <span>Critical Trap</span>
            </span>
            <span className="flex items-center space-x-1.5 text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Suspicious</span>
            </span>
            <span className="flex items-center space-x-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Safe Baseline</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
