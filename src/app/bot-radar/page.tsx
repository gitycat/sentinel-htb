"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Radar,
  Sparkles,
  Loader2,
  AlertTriangle,
  CheckCircle,
  Copy,
  Clock,
  Users,
  Search,
  Filter,
  BarChart3,
  Bot,
  Flame,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { getFallbackRadarAnalysis, BotRadarAnalysisResult } from "@/lib/gemini";
import { formatNumber, formatPercent } from "@/lib/utils";

function BotRadarContent() {
  const searchParams = useSearchParams();
  const initialTicker = searchParams.get("ticker")?.toUpperCase() || "NXTC";

  const [selectedTicker, setSelectedTicker] = useState<string>(initialTicker);
  const [radarData, setRadarData] = useState<BotRadarAnalysisResult>(() =>
    getFallbackRadarAnalysis(initialTicker)
  );
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [filterScript, setFilterScript] = useState<string>("ALL");
  const [activeTab, setActiveTab] = useState<"ALL" | "BOTS" | "ORGANIC">("ALL");
  const [hoveredTime, setHoveredTime] = useState<string | null>(null);

  // Update data when ticker changes
  useEffect(() => {
    setRadarData(getFallbackRadarAnalysis(selectedTicker));
    setFilterScript("ALL");
  }, [selectedTicker]);

  // Run dynamic Gemini Copy-Pasta & Coordination Scan
  const handleRunAiScan = async () => {
    setIsScanning(true);
    try {
      const res = await fetch("/api/bot-radar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticker: selectedTicker }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        setRadarData(json.data);
      }
    } catch (err) {
      console.error("Copy-Pasta Scan failed:", err);
    } finally {
      setIsScanning(false);
    }
  };

  // Filter posts by script template and bot/organic tab
  const filteredPosts = useMemo(() => {
    return radarData.posts.filter((post) => {
      if (activeTab === "BOTS" && !post.isBot) return false;
      if (activeTab === "ORGANIC" && post.isBot) return false;
      if (filterScript !== "ALL" && post.scriptGroup !== filterScript) return false;
      return true;
    });
  }, [radarData.posts, activeTab, filterScript]);

  // Get distinct script templates for filter
  const scriptGroups = useMemo(() => {
    return Array.from(new Set(radarData.posts.map((p) => p.scriptGroup)));
  }, [radarData.posts]);

  // Max value for bar chart scaling
  const maxBarValue = useMemo(() => {
    return Math.max(...radarData.timelineData.map((d) => Math.max(d.organicCount, d.botCount)), 10);
  }, [radarData.timelineData]);

  const isCoordinated = radarData.coordinationScore >= 70;

  return (
    <div className="space-y-6">
      {/* Top Header & Ticker Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-terminal-border/80 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Radar className="w-5 h-5 text-red-400 animate-pulse" />
            <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-white uppercase">
              Bot-Sync Timeline &amp; Copy-Pasta Scanner
            </h1>
            <span
              className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase border ${
                isCoordinated
                  ? "bg-red-950 text-red-400 border-red-800"
                  : "bg-emerald-950 text-emerald-400 border-emerald-800"
              }`}
            >
              {isCoordinated ? "SYNCHRONIZED ATTACK DETECTED" : "ORGANIC BASELINE"}
            </span>
          </div>
          <p className="text-xs text-terminal-muted font-mono mt-1">
            Visual verification of market manipulation: time-clustered post volume vs. identical copy-pasted text templates.
          </p>
        </div>

        {/* Ticker Selector & Gemini Trigger */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center space-x-1.5 bg-terminal-card border border-terminal-border rounded p-1 font-mono text-xs">
            <span className="text-slate-500 px-1 text-[11px]">TARGET:</span>
            {["NXTC", "MEMX", "NVAI", "SOLR", "CYBR"].map((ticker) => (
              <button
                key={ticker}
                onClick={() => setSelectedTicker(ticker)}
                className={`px-3 py-1 rounded transition-colors ${
                  selectedTicker === ticker
                    ? "bg-slate-800 text-emerald-400 font-bold border border-emerald-900/60"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                ${ticker}
              </button>
            ))}
          </div>

          <button
            onClick={handleRunAiScan}
            disabled={isScanning}
            className="flex items-center space-x-1.5 bg-purple-950/80 hover:bg-purple-900 text-purple-200 border border-purple-700/80 font-mono text-xs font-semibold px-3 py-1.5 rounded transition-all shadow-[0_0_12px_rgba(168,85,247,0.2)] disabled:opacity-50"
          >
            {isScanning ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-400" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            )}
            <span>{isScanning ? "Scanning with Gemini..." : "Gemini AI Copy-Pasta Scan"}</span>
          </button>
        </div>
      </div>

      {/* 3 Overview Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Coordination Score (Big Number for Non-Technical Users) */}
        <div className="bg-terminal-card border border-terminal-border/80 rounded-lg p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-mono text-terminal-muted">
            <span>OVERALL COORDINATION SCORE</span>
            <Bot className="w-4 h-4 text-red-400" />
          </div>

          <div className="my-3 flex items-baseline space-x-3">
            <span
              className={`text-5xl font-extrabold font-mono ${
                isCoordinated ? "text-red-400" : "text-emerald-400"
              }`}
            >
              {radarData.coordinationScore}%
            </span>
            <span
              className={`text-xs font-mono font-bold uppercase ${
                isCoordinated ? "text-red-300" : "text-emerald-300"
              }`}
            >
              {isCoordinated ? "HIGH COORDINATION" : "NATURAL CHATTER"}
            </span>
          </div>

          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isCoordinated ? "bg-red-500" : "bg-emerald-500"
              }`}
              style={{ width: `${radarData.coordinationScore}%` }}
            />
          </div>

          <div className="mt-2 text-[10px] text-slate-400 font-mono">
            {isCoordinated
              ? "Calculated from timestamp grouping density and duplicated text overlapping."
              : "Decentralized discussion with independent posting frequencies."}
          </div>
          <div
            className={`absolute top-0 left-0 w-1.5 h-full ${
              isCoordinated ? "bg-red-500" : "bg-emerald-500"
            }`}
          />
        </div>

        {/* Timestamp Grouping Sub-Score */}
        <div className="bg-terminal-card border border-terminal-border/80 rounded-lg p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-mono text-terminal-muted">
            <span>TIMESTAMP GROUPING (SYNC INDEX)</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>

          <div className="my-3 flex items-baseline space-x-3">
            <span
              className={`text-4xl font-extrabold font-mono ${
                radarData.timestampGroupingScore > 70 ? "text-amber-400" : "text-emerald-400"
              }`}
            >
              {radarData.timestampGroupingScore}%
            </span>
            <span className="text-xs font-mono text-slate-400">
              {radarData.timestampGroupingScore > 70 ? "Single-Spike Clustering" : "Poisson Spread"}
            </span>
          </div>

          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
            <div
              className="h-full bg-amber-500 rounded-full transition-all duration-500"
              style={{ width: `${radarData.timestampGroupingScore}%` }}
            />
          </div>

          <div className="mt-2 text-[10px] text-slate-400 font-mono">
            Measures whether posts cluster within a tight temporal window (e.g. 15-minute burst).
          </div>
          <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500" />
        </div>

        {/* Text Overlap / Plagiarism Sub-Score */}
        <div className="bg-terminal-card border border-terminal-border/80 rounded-lg p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-mono text-terminal-muted">
            <span>COPY-PASTA OVERLAP RATIO</span>
            <Copy className="w-4 h-4 text-purple-400" />
          </div>

          <div className="my-3 flex items-baseline space-x-3">
            <span
              className={`text-4xl font-extrabold font-mono ${
                radarData.textOverlapScore > 60 ? "text-purple-400" : "text-emerald-400"
              }`}
            >
              {radarData.textOverlapScore}%
            </span>
            <span className="text-xs font-mono text-slate-400">
              {radarData.duplicatePhrases.length} Plagiarized Scripts
            </span>
          </div>

          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
            <div
              className="h-full bg-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${radarData.textOverlapScore}%` }}
            />
          </div>

          <div className="mt-2 text-[10px] text-slate-400 font-mono">
            Identifies verbatim sentence templates reused across distinct accounts.
          </div>
          <div className="absolute top-0 left-0 w-1.5 h-full bg-purple-500" />
        </div>
      </div>

      {/* Forensic Verdict Banner */}
      <div
        className={`border rounded-lg p-4 font-mono text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
          isCoordinated
            ? "bg-red-950/30 border-red-900/80 text-red-200"
            : "bg-emerald-950/30 border-emerald-900/80 text-emerald-200"
        }`}
      >
        <div className="flex items-start space-x-3">
          {isCoordinated ? (
            <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          )}
          <div>
            <div className="font-bold uppercase tracking-wider text-sm flex items-center space-x-2">
              <span>{radarData.verdict.replace("_", " ")}</span>
              <span className="text-[10px] bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700 text-slate-300">
                {radarData.modelUsed.includes("gemini") ? "GEMINI 1.5 FLASH" : "HEURISTIC ENGINE"}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {radarData.summaryRationale}
            </p>
          </div>
        </div>

        {isCoordinated && (
          <Link
            href={`/dossier?ticker=${selectedTicker}`}
            className="shrink-0 bg-red-900/80 hover:bg-red-800 text-white font-bold px-3 py-1.5 rounded border border-red-700 flex items-center space-x-1.5 text-xs transition-colors"
          >
            <span>Refer to SEC</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>

      {/* Section 1: The Sync Timeline (Dual-Bar Chart: Organic vs Bot) */}
      <div className="bg-terminal-card border border-terminal-border/80 rounded-lg p-5 font-mono text-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-terminal-border/80 pb-3">
          <div>
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4 text-terminal-cyan" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                The Sync Timeline: Organic Chatter vs. Coordinated Bot Spikes
              </h2>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Organic posts follow a random, dispersed curve across trading hours. Bots fire in unnatural synchronized clusters.
            </p>
          </div>

          {/* Timeline Chart Legend */}
          <div className="flex items-center space-x-4 text-[11px]">
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded bg-emerald-500" />
              <span className="text-slate-300 font-semibold">Organic Chatter</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded bg-red-500 animate-pulse" />
              <span className="text-red-400 font-bold">Coordinated Botnet</span>
            </div>
          </div>
        </div>

        {/* Clean, High-Precision Time-Series Dual Bar Visualizer */}
        <div className="relative pt-6 pb-2">
          {/* Bar Chart Container */}
          <div className="h-64 flex items-end justify-between gap-2 md:gap-4 px-2 border-b border-slate-700">
            {radarData.timelineData.map((d, idx) => {
              const botHeightPct = (d.botCount / maxBarValue) * 100;
              const orgHeightPct = (d.organicCount / maxBarValue) * 100;
              const isPeak = d.botCount >= 100;
              const isHovered = hoveredTime === d.time;

              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredTime(d.time)}
                  onMouseLeave={() => setHoveredTime(null)}
                  className="flex-1 flex flex-col items-center justify-end h-full group relative cursor-pointer"
                >
                  {/* Tooltip Overlay */}
                  {isHovered && (
                    <div className="absolute -top-16 z-20 bg-slate-900 border border-slate-700 text-white rounded p-2 text-[10px] whitespace-nowrap shadow-xl">
                      <div className="font-bold text-amber-400 mb-0.5">{d.time} EST</div>
                      <div className="text-red-400">🤖 Bot Posts: {d.botCount}</div>
                      <div className="text-emerald-400">👤 Organic Posts: {d.organicCount}</div>
                    </div>
                  )}

                  {/* Dual Bars */}
                  <div className="w-full flex items-end justify-center space-x-1 h-full">
                    {/* Organic Bar */}
                    <div
                      className="w-1/2 bg-emerald-500/80 hover:bg-emerald-400 rounded-t transition-all duration-300"
                      style={{ height: `${Math.max(4, orgHeightPct)}%` }}
                    />
                    {/* Bot Bar */}
                    <div
                      className={`w-1/2 rounded-t transition-all duration-300 ${
                        isPeak
                          ? "bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.8)]"
                          : d.botCount > 0
                          ? "bg-red-600/80 hover:bg-red-500"
                          : "bg-transparent"
                      }`}
                      style={{ height: `${Math.max(d.botCount > 0 ? 4 : 0, botHeightPct)}%` }}
                    />
                  </div>

                  {/* Time Label */}
                  <span className="text-[10px] text-slate-400 mt-2 font-mono group-hover:text-white">
                    {d.time}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Graph Annotations */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 mt-3 pt-1">
            <span>Trading Timeline (Market Pre-Open &rarr; Regular Trading Hours)</span>
            {isCoordinated && (
              <span className="text-red-400 font-bold flex items-center space-x-1">
                <Flame className="w-3.5 h-3.5" />
                <span>UNNATURAL 382-POST BURST DETECTED AT 09:30 AM EST</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Section 2: The Copy-Pasta Feed */}
      <div className="bg-terminal-card border border-terminal-border/80 rounded-lg p-5 font-mono text-xs space-y-4">
        {/* Feed Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-terminal-border/80 pb-3">
          <div className="flex items-center space-x-2">
            <Copy className="w-4 h-4 text-purple-400" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              The Copy-Pasta Feed: Verbatim Script Plagiarism
            </h2>
            <span className="text-[10px] bg-purple-950 text-purple-300 border border-purple-800 px-2 py-0.5 rounded font-bold">
              HIGHLIGHTED IN RED
            </span>
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Bot vs Organic Tab Filter */}
            <div className="flex items-center bg-terminal-bg border border-terminal-border rounded p-1 text-xs">
              {(["ALL", "BOTS", "ORGANIC"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-2.5 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                    activeTab === tab
                      ? "bg-slate-800 text-emerald-400 border border-emerald-900/60"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Script Filter Dropdown */}
            {scriptGroups.length > 1 && (
              <select
                value={filterScript}
                onChange={(e) => setFilterScript(e.target.value)}
                className="bg-terminal-bg border border-terminal-border rounded text-[11px] px-2 py-1 text-white font-mono focus:outline-none focus:border-purple-500"
              >
                <option value="ALL">All Script Templates ({scriptGroups.length})</option>
                {scriptGroups.map((g, i) => (
                  <option key={i} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* Highlight Guide Banner */}
        <div className="bg-slate-900/60 p-2.5 rounded border border-terminal-border/80 text-[11px] text-slate-300 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-slate-400 font-semibold">Visual Proof:</span>
            <span>
              Text highlighted in{" "}
              <span className="text-red-400 bg-red-950/80 border border-red-800 px-1 py-0.5 rounded font-bold">
                Red
              </span>{" "}
              represents identical phrases copy-pasted across multiple distinct accounts.
            </span>
          </div>
          <span className="text-slate-500 text-[10px] hidden sm:inline">
            Showing {filteredPosts.length} posts
          </span>
        </div>

        {/* Posts Feed Grid */}
        <div className="space-y-3">
          {filteredPosts.length === 0 ? (
            <div className="py-12 text-center text-slate-500">
              No posts match the selected filter.
            </div>
          ) : (
            filteredPosts.map((post) => (
              <div
                key={post.id}
                className={`p-4 rounded-lg border transition-all ${
                  post.isBot
                    ? "bg-[#0b0e17] border-red-900/60 hover:border-red-700/80 shadow-[0_0_8px_rgba(239,68,68,0.1)]"
                    : "bg-[#0b0e17] border-slate-800 hover:border-emerald-800/80"
                }`}
              >
                {/* Post Metadata Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2 mb-2.5 text-[11px]">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white text-xs">{post.handle}</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase border ${
                        post.isBot
                          ? "bg-red-950 text-red-400 border-red-800"
                          : "bg-emerald-950 text-emerald-400 border-emerald-800"
                      }`}
                    >
                      {post.isBot ? "BOT ACCOUNT" : "ORGANIC INVESTOR"}
                    </span>
                    <span className="text-purple-300 bg-purple-950/60 border border-purple-800 px-1.5 py-0.2 rounded text-[10px]">
                      {post.scriptGroup}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3 text-slate-400 text-[10px]">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span>{post.timestamp}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Users className="w-3 h-3 text-slate-500" />
                      <span>{formatNumber(post.followers)} followers</span>
                    </span>
                    <span>Age: {post.accountAgeDays}d</span>
                  </div>
                </div>

                {/* Post Text with Red Highlighted Copy-Pasta Snippets */}
                <div className="text-xs text-slate-200 leading-relaxed font-mono">
                  {post.duplicatePhrasesFound.length > 0 ? (
                    <div
                      dangerouslySetInnerHTML={{
                        __html: post.highlightedTextHtml.replace(
                          /<mark class='copy-pasta-highlight'>(.*?)<\/mark>/g,
                          "<span class='text-red-400 bg-red-950/80 border border-red-800 px-1.5 py-0.5 rounded font-bold shadow-[0_0_8px_rgba(239,68,68,0.25)]'>$1</span>"
                        ),
                      }}
                    />
                  ) : (
                    <span>{post.text}</span>
                  )}
                </div>

                {/* Duplication Evidence Tag */}
                {post.duplicatePhrasesFound.length > 0 && (
                  <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
                    <span className="text-red-400 font-semibold flex items-center space-x-1">
                      <Copy className="w-3 h-3" />
                      <span>
                        Identical text matches {radarData.posts.filter((p) => p.scriptGroup === post.scriptGroup).length - 1} other bot accounts in this syndicate.
                      </span>
                    </span>
                    <span className="text-slate-500 uppercase font-bold">CONFIRMED COPY-PASTA</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default function BotRadarPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500 font-mono">Loading Bot Radar...</div>}>
      <BotRadarContent />
    </Suspense>
  );
}

