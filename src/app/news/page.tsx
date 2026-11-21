"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Newspaper,
  Globe,
  Bot,
  Sparkles,
  ShieldAlert,
  AlertTriangle,
  TrendingUp,
  BarChart3,
  Search,
  FileText,
  Radar,
  Calculator,
  ExternalLink,
  Clock,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Filter,
  Layers,
  ChevronDown,
  Scale,
  Flame,
  Activity,
} from "lucide-react";
import {
  MACRO_PULSE_METRICS,
  EDUCATIONAL_BRIEFS,
  getTickerNewsProfile,
  TickerNewsProfile,
  NewsArticle,
} from "@/data/mockNews";
import { MOCK_TICKERS } from "@/data/mockData";
import { formatCurrency, formatPercent } from "@/lib/utils";

function MarketNewsContent() {
  const searchParams = useSearchParams();
  const initialTicker = searchParams.get("ticker")?.toUpperCase().replace(/^\$/, "") || "NXTC";

  // Tab State: Tab 1 = "macro", Tab 2 = "asset"
  const [activeTab, setActiveTab] = useState<"macro" | "asset">(
    searchParams.get("ticker") ? "asset" : "macro"
  );

  // Selected Ticker for Tab 2
  const [selectedTicker, setSelectedTicker] = useState<string>(initialTicker);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [articleCategoryFilter, setArticleCategoryFilter] = useState<string>("ALL");

  // Sync selected ticker if URL param changes
  useEffect(() => {
    const param = searchParams.get("ticker");
    if (param) {
      setSelectedTicker(param.toUpperCase().replace(/^\$/, ""));
      setActiveTab("asset");
    }
  }, [searchParams]);

  // Retrieve news profile for selected ticker
  const tickerProfile: TickerNewsProfile = useMemo(() => {
    return getTickerNewsProfile(selectedTicker);
  }, [selectedTicker]);

  // Filtered tickers for search dropdown / pills
  const filteredTickers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase().replace(/^\$/, "");
    if (!q) return MOCK_TICKERS;
    return MOCK_TICKERS.filter(
      (t) =>
        t.symbol.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.sector.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Filtered articles in Tab 2
  const filteredArticles = useMemo(() => {
    if (articleCategoryFilter === "ALL") return tickerProfile.articles;
    return tickerProfile.articles.filter((a) => a.category === articleCategoryFilter);
  }, [tickerProfile, articleCategoryFilter]);

  // Threat label for active ticker
  const isCritical = tickerProfile.riskLevel === "CRITICAL";
  const isSafe = tickerProfile.riskLevel === "LOW";
  const threatBadge = isCritical ? (
    <span className="inline-flex items-center space-x-1.5 bg-red-500/10 text-red-400 border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.2)] px-2.5 py-0.5 rounded-full text-xs font-bold font-mono">
      <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
      <span>CRITICAL TRAP</span>
    </span>
  ) : isSafe ? (
    <span className="inline-flex items-center space-x-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.2)] px-2.5 py-0.5 rounded-full text-xs font-bold font-mono">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
      <span>SAFE BASELINE</span>
    </span>
  ) : (
    <span className="inline-flex items-center space-x-1.5 bg-amber-500/10 text-amber-400 border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)] px-2.5 py-0.5 rounded-full text-xs font-bold font-mono">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(245,158,11,0.8)]" />
      <span>SUSPICIOUS</span>
    </span>
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* 1. Header & Live Telemetry Marquee Banner */}
      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5 md:p-6 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
              <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-bold drop-shadow-[0_0_6px_rgba(6,182,212,0.3)]">
                INTELLIGENCE FEED &bull; MODULE 05
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold font-mono text-white flex items-center space-x-2.5 drop-shadow-[0_0_10px_rgba(255,255,255,0.15)]">
              <Newspaper className="w-6 h-6 text-cyan-400" />
              <span>Market News &amp; Forensic Intel</span>
            </h1>
            <p className="text-xs text-slate-400 font-sans max-w-3xl">
              Real-time media distribution surveillance, micro-cap astroturfing detection, and regulatory Form 4 cross-referencing. Track how fake PR wires synchronize with bot spikes and insider liquidation.
            </p>
          </div>

          {/* Quick Engine Status Pill */}
          <div className="shrink-0 bg-slate-950/60 backdrop-blur-sm border border-slate-700/60 px-4 py-2.5 rounded-xl text-right font-mono shadow-inner">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Surveillance Status</div>
            <div className="text-xs font-bold text-emerald-400 flex items-center justify-end space-x-1.5 mt-0.5 drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
              <span>RADAR MONITORING 1,420 TICKERS</span>
            </div>
          </div>
        </div>

        {/* 2. TWO-TAB SEGMENTED TOGGLE SWITCH */}
        <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex p-1 bg-slate-950/60 border border-slate-700/60 rounded-xl shadow-inner font-mono text-xs">
            <button
              type="button"
              onClick={() => setActiveTab("macro")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-95 ${
                activeTab === "macro"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.25)]"
                  : "text-slate-400 hover:text-white border border-transparent"
              }`}
            >
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>1. Macro &amp; Pump-and-Dump Dynamics</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("asset")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-95 ${
                activeTab === "asset"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.25)]"
                  : "text-slate-400 hover:text-white border border-transparent"
              }`}
            >
              <Bot className="w-4 h-4 text-emerald-400" />
              <span>2. Asset-Specific Telemetry News</span>
            </button>
          </div>

          <div className="text-[11px] text-slate-400 font-mono hidden md:flex items-center space-x-1.5">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>Tape Latency: &lt; 250ms &bull; Wire Sources: 82 Aggregators</span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: MACRO & PUMP-AND-DUMP DYNAMICS (GENERAL MARKET VIEW)               */}
      {/* ========================================================================= */}
      {activeTab === "macro" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Section 1A: Macro Pulse Sentiment Cards */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <Activity className="w-4 h-4 text-cyan-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
                Macro Surveillance Pulse &bull; System-Wide Sentiment
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {MACRO_PULSE_METRICS.map((metric) => (
                <div
                  key={metric.id}
                  className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4.5 flex flex-col justify-between space-y-3 hover:border-cyan-500/50 hover:bg-slate-900/60 transition-all duration-200 shadow-lg hover:shadow-cyan-500/5 group"
                >
                  <div className="space-y-1.5">
                    <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider font-semibold">
                      {metric.label}
                    </div>
                    <div className="text-base font-bold font-mono text-white tracking-tight">
                      {metric.value}
                    </div>
                    <div className="text-[11px] font-mono font-semibold text-cyan-400 drop-shadow-[0_0_6px_rgba(6,182,212,0.3)]">
                      {metric.change}
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-snug font-sans pt-2 border-t border-slate-800/80">
                    {metric.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 1B: Educational / Diagnostic Briefs */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
                Diagnostic Briefs &bull; How Modern Market Manipulation Operates
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {EDUCATIONAL_BRIEFS.map((brief, idx) => (
                <div
                  key={brief.id}
                  className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-xl hover:border-slate-600 transition-all duration-200"
                >
                  <div className="space-y-3">
                    {/* Badge and Title */}
                    <div className="space-y-1.5 border-b border-slate-800 pb-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800">
                          {brief.tag}
                        </span>
                        <span className="text-xs font-mono text-slate-500">Brief 0{idx + 1}</span>
                      </div>
                      <h3 className="text-base font-bold text-white font-mono leading-tight">
                        {brief.title}
                      </h3>
                      <p className="text-xs text-slate-300 font-sans leading-relaxed">
                        {brief.summary}
                      </p>
                    </div>

                    {/* Step-by-Step Breakdown */}
                    <div className="space-y-2.5">
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                        Core Operational Mechanics:
                      </div>
                      {brief.keyMechanics.map((mech, mIdx) => (
                        <div
                          key={mIdx}
                          className="bg-slate-950/80 border border-slate-800/80 rounded-lg p-2.5 text-xs font-sans space-y-0.5"
                        >
                          <div className="font-mono font-bold text-emerald-400 text-[11px]">
                            {mech.step}
                          </div>
                          <p className="text-slate-300 text-[11px] leading-snug">
                            {mech.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Regulatory Context Box */}
                    <div className="bg-amber-950/20 border border-amber-900/40 rounded-lg p-3 text-[11px] text-amber-200/90 font-sans leading-relaxed">
                      <span className="font-mono font-bold text-amber-400 block text-[10px] uppercase mb-0.5">
                        Statutory / Regulatory Violation:
                      </span>
                      {brief.regulatoryContext}
                    </div>
                  </div>

                  {/* Forensic Takeaway Footer */}
                  <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-start space-x-1.5">
                    <span className="text-emerald-400 font-bold shrink-0">&bull; TAKEAWAY:</span>
                    <span className="text-slate-300 font-sans">{brief.takeaway}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 1C: Direct Route to Surveillance Modules Banner */}
          <div className="bg-[#0b101c] border border-cyan-900/60 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-4 h-4 text-cyan-400" />
                <h4 className="text-sm font-bold font-mono text-white">
                  Suspect Anomaly Detected in Your Watchlist?
                </h4>
              </div>
              <p className="text-xs text-slate-400 font-sans">
                Cross-reference suspicious press releases against coordinated social bot clusters, or calculate borrow carry costs before entering a trade.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/bot-radar"
                className="inline-flex items-center space-x-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-750 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors"
              >
                <Radar className="w-3.5 h-3.5 text-red-400" />
                <span>Launch Bot-Radar</span>
              </Link>
              <Link
                href="/risk-engine"
                className="inline-flex items-center space-x-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-750 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors"
              >
                <Calculator className="w-3.5 h-3.5 text-amber-400" />
                <span>HTB Risk Engine</span>
              </Link>
              <Link
                href="/dossier"
                className="inline-flex items-center space-x-1.5 bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg text-xs font-mono font-bold transition-all shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>SEC Whistleblower Dossier</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: ASSET-SPECIFIC TELEMETRY NEWS (INDIVIDUAL STOCK LOOKUP)             */}
      {/* ========================================================================= */}
      {activeTab === "asset" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Section 2A: Stock Search & Quick Selector Bar */}
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5 md:p-6 shadow-xl space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                  Target Equity Telemetry
                </span>
                <h2 className="text-base font-bold font-mono text-white flex items-center space-x-2">
                  <span>Select Stock for Forensic News Feed</span>
                </h2>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-80">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter ticker or company... (e.g. $MEMX)"
                  className="w-full bg-slate-900/70 backdrop-blur-sm border border-slate-700/60 focus:border-cyan-500/80 rounded-xl text-xs pl-9 pr-3 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-cyan-500/40 font-sans transition-all shadow-inner"
                />
              </div>
            </div>

            {/* Quick-Pick Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-slate-800/80">
              <span className="text-[10px] text-slate-400 font-mono mr-1 font-semibold">Hot Targets:</span>
              {filteredTickers.slice(0, 10).map((t) => (
                <button
                  key={t.symbol}
                  type="button"
                  onClick={() => setSelectedTicker(t.symbol)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-all duration-200 hover:scale-105 active:scale-95 ${
                    selectedTicker === t.symbol
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/60 shadow-[0_0_8px_rgba(6,182,212,0.2)]"
                      : "bg-slate-900/70 text-slate-400 hover:text-white border border-slate-700/60 hover:border-slate-600"
                  }`}
                >
                  ${t.symbol}
                </button>
              ))}
            </div>
          </div>

          {/* Section 2B: Selected Ticker Overview & AI Forensic Summary */}
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 md:p-7 shadow-xl space-y-6">
            {/* Stock Metadata Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
              <div className="flex items-center space-x-3">
                <span className="text-2xl font-bold font-mono text-white tracking-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.15)]">
                  ${tickerProfile.symbol}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-200">{tickerProfile.name}</h3>
                  <span className="text-xs text-slate-400 font-mono">{tickerProfile.sector}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="text-right font-mono">
                  <div className="text-sm font-bold text-white">
                    {formatCurrency(tickerProfile.price)}
                  </div>
                  <div
                    className={`text-xs font-semibold ${
                      tickerProfile.change24h > 0 ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {formatPercent(tickerProfile.change24h)}
                  </div>
                </div>
                {threatBadge}
              </div>
            </div>

            {/* AI Forensic Summary Box */}
            <div className="bg-slate-950/40 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-5 md:p-6 space-y-4 shadow-inner">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bot className="w-4 h-4 text-cyan-400 drop-shadow-[0_0_6px_rgba(6,182,212,0.4)]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-300 font-mono drop-shadow-[0_0_6px_rgba(6,182,212,0.3)]">
                    Gemini AI Forensic Media Assessment
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700 shadow-sm font-semibold">
                  REAL-TIME SYNTHESIS
                </span>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed font-sans font-medium">
                &ldquo;{tickerProfile.aiSummary}&rdquo;
              </p>

              {/* 3 Telemetry Pill Counters */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 border-t border-slate-800/80">
                <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-700/60 rounded-xl p-3 font-mono shadow-sm">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">PR Velocity</div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {tickerProfile.prVelocity}
                  </div>
                </div>

                <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-700/60 rounded-xl p-3 font-mono shadow-sm">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">News Authenticity</div>
                  <div
                    className={`text-sm font-bold mt-0.5 ${
                      tickerProfile.authenticityScore < 30
                        ? "text-red-400 drop-shadow-[0_0_6px_rgba(239,68,68,0.3)]"
                        : tickerProfile.authenticityScore < 70
                        ? "text-amber-400 drop-shadow-[0_0_6px_rgba(245,158,11,0.3)]"
                        : "text-emerald-400 drop-shadow-[0_0_6px_rgba(16,185,129,0.3)]"
                    }`}
                  >
                    {tickerProfile.authenticityScore} / 100
                  </div>
                </div>

                <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-700/60 rounded-xl p-3 font-mono shadow-sm">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Bot Syndicate Match</div>
                  <div
                    className={`text-sm font-bold mt-0.5 ${
                      tickerProfile.syndicateMatchPct > 70
                        ? "text-red-400"
                        : tickerProfile.syndicateMatchPct > 30
                        ? "text-amber-400"
                        : "text-emerald-400"
                    }`}
                  >
                    {tickerProfile.syndicateMatchPct}% Correlation
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2C: Feed Section - Press Releases & News Snippets */}
          <div className="space-y-4">
            {/* Category Filter Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-2">
                <Newspaper className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
                  Monitored Press Releases &amp; Wire Telemetry ({filteredArticles.length})
                </h3>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                {[
                  { key: "ALL", label: "All Items" },
                  { key: "ASTROTURF_PR", label: "Suspected Astroturf" },
                  { key: "SEC_FILING", label: "SEC Form 4" },
                  { key: "BORROW_DESK_ALERT", label: "Borrow Alerts" },
                  { key: "ORGANIC_NEWS", label: "Organic News" },
                ].map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setArticleCategoryFilter(f.key)}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      articleCategoryFilter === f.key
                        ? "bg-slate-800 text-cyan-400 font-bold border border-slate-700"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles List */}
            <div className="space-y-3.5">
              {filteredArticles.length === 0 ? (
                <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-2xl p-8 text-center text-slate-400 font-mono text-xs shadow-lg">
                  No press releases match the selected filter for ${tickerProfile.symbol}.
                </div>
              ) : (
                filteredArticles.map((article) => {
                  const isAstroturf = article.badgeType === "astroturf";
                  const isFiling = article.badgeType === "filing";
                  const isBorrow = article.badgeType === "borrow";

                  return (
                    <div
                      key={article.id}
                      className={`rounded-2xl p-5 border backdrop-blur-md transition-all duration-200 ${
                        isAstroturf
                          ? "bg-slate-900/40 border-red-500/30 hover:border-red-500/60 shadow-[0_0_15px_rgba(239,68,68,0.1)]"
                          : isFiling
                          ? "bg-slate-900/40 border-cyan-500/30 hover:border-cyan-500/60 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
                          : isBorrow
                          ? "bg-slate-900/40 border-amber-500/30 hover:border-amber-500/60 shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                          : "bg-slate-900/40 border-slate-700/50 hover:border-slate-600 shadow-lg"
                      }`}
                    >
                      <div className="space-y-3">
                        {/* Top Line: Badge, Source, Timestamp */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/40 pb-2.5">
                          <div className="flex items-center space-x-2">
                            <span
                              className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full border ${
                                isAstroturf
                                  ? "bg-red-500/10 text-red-400 border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
                                  : isFiling
                                  ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                                  : isBorrow
                                  ? "bg-amber-500/10 text-amber-400 border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)]"
                                  : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                              }`}
                            >
                              {article.badgeLabel}
                            </span>
                            <span className="text-xs text-slate-400 font-mono font-medium">
                              {article.source}
                            </span>
                          </div>

                          <div className="flex items-center space-x-1.5 text-[11px] text-slate-400 font-mono">
                            <Clock className="w-3.5 h-3.5 text-slate-500" />
                            <span>{article.timestamp}</span>
                          </div>
                        </div>

                        {/* Article Headline */}
                        <h4 className="text-sm md:text-base font-bold font-mono text-white leading-snug">
                          {article.title}
                        </h4>

                        {/* Article Summary */}
                        <p className="text-xs text-slate-300 font-sans leading-relaxed">
                          {article.summary}
                        </p>

                        {/* Forensic Analysis Callout */}
                        <div
                          className={`rounded-xl p-3.5 text-xs font-mono space-y-1 backdrop-blur-sm ${
                            isAstroturf
                              ? "bg-red-950/30 border border-red-500/30 text-red-200"
                              : isFiling
                              ? "bg-cyan-950/30 border border-cyan-500/30 text-cyan-200"
                              : isBorrow
                              ? "bg-amber-950/30 border border-amber-500/30 text-amber-200"
                              : "bg-slate-950/60 border border-slate-700/50 text-slate-300"
                          }`}
                        >
                          <div className="flex items-center space-x-1.5 font-bold text-[10px] uppercase">
                            <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
                            <span className="text-cyan-400">Sentinel Forensic Flag:</span>
                          </div>
                          <p className="font-sans text-[11px] leading-relaxed">
                            {article.forensicNote}
                          </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-700/40 text-xs">
                          <span className="text-[11px] text-slate-400 font-mono">
                            Related Symbol: <strong className="text-white font-bold">${article.ticker}</strong>
                          </span>

                          <div className="flex items-center space-x-2">
                            <Link
                              href={`/bot-radar?ticker=${article.ticker}`}
                              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-700/60 text-slate-300 hover:text-white font-mono text-[11px] transition-all hover:scale-[1.02] active:scale-95 shadow-sm"
                            >
                              <Radar className="w-3 h-3 text-red-400" />
                              <span>Bot-Radar</span>
                            </Link>

                            <Link
                              href={`/risk-engine?ticker=${article.ticker}`}
                              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-700/60 text-slate-300 hover:text-white font-mono text-[11px] transition-all hover:scale-[1.02] active:scale-95 shadow-sm"
                            >
                              <Calculator className="w-3 h-3 text-amber-400" />
                              <span>HTB Risk</span>
                            </Link>

                            <Link
                              href={`/dossier?ticker=${article.ticker}`}
                              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 hover:text-white font-mono text-[11px] transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                            >
                              <FileText className="w-3 h-3 text-cyan-400" />
                              <span>SEC Dossier</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MarketNewsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-center text-slate-400 font-mono text-xs">
          Loading Market News &amp; Intel...
        </div>
      }
    >
      <MarketNewsContent />
    </Suspense>
  );
}
