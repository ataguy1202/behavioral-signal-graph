"use client";

import { useState } from "react";
import { useGraph } from "@/lib/graph-context";
import GraphCanvas from "@/components/graph-canvas";
import EntityDetailPanel from "@/components/entity-detail-panel";
import QueryBuilder from "@/components/query-builder";
import AlertConfig from "@/components/alert-config";

function WelcomeOverlay({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1418]/90 backdrop-blur-md">
      <div className="max-w-[560px] bg-[#131B21] border border-[#2A3640] rounded-2xl p-8 mx-4">
        <div className="flex items-center gap-3 mb-5">
          <h1 className="text-lg font-bold tracking-tight">
            <span className="text-[#F7F7F7]">abnormal</span>
            <span className="text-[#C7E913] ml-1">ai</span>
          </h1>
          <span className="text-[9px] font-semibold uppercase tracking-wider text-[#0D1418] bg-[#C7E913] px-2 py-0.5 rounded">MVP</span>
        </div>

        <h2 className="text-2xl font-bold text-[#F7F7F7] mb-3 tracking-tight">Behavioral Signal Graph</h2>

        <p className="text-sm text-[#8A9BAA] leading-relaxed mb-4">
          This is a working prototype of a platform feature I designed for Abnormal AI. It maps behavioral signals (login patterns, email activity, vendor communications) into a visual graph where you can see how users, vendors, accounts, and domains relate to each other and where risk is building up.
        </p>

        <div className="space-y-3 mb-6">
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 rounded bg-[#6863F220] flex items-center justify-center flex-shrink-0 mt-0.5">
              <div className="w-2 h-2 rounded-full bg-[#6863F2]" />
            </div>
            <p className="text-xs text-[#8A9BAA]"><span className="text-[#F7F7F7] font-medium">Click any node</span> in the graph to inspect its risk score, behavioral signals, trend data, and connected entities</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 rounded bg-[#51D5C820] flex items-center justify-center flex-shrink-0 mt-0.5">
              <div className="w-2 h-2 rounded-full bg-[#51D5C8]" />
            </div>
            <p className="text-xs text-[#8A9BAA]"><span className="text-[#F7F7F7] font-medium">Use the Query Builder</span> on the right to filter by entity type, signal domain, and relationship depth. The graph updates in real time</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 rounded bg-[#C7E91320] flex items-center justify-center flex-shrink-0 mt-0.5">
              <div className="w-2 h-2 rounded-full bg-[#C7E913]" />
            </div>
            <p className="text-xs text-[#8A9BAA]"><span className="text-[#F7F7F7] font-medium">Scores update live</span> every few seconds to simulate real behavioral data ingestion. Alert subscriptions at the bottom trigger on threshold crossings</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-[11px] text-[#3A4B5A]">Built with Next.js, TypeScript, HTML5 Canvas, Tailwind CSS</p>
          <button
            onClick={onDismiss}
            className="px-5 py-2 rounded-lg bg-[#C7E913] text-[#0D1418] text-sm font-semibold hover:bg-[#D4F020] transition-colors"
          >
            Explore the Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { selectedEntityId, tick, entities } = useGraph();
  const [showWelcome, setShowWelcome] = useState(true);

  const highRisk = entities.filter((e) => e.compositeScore > 70).length;
  const avgScore = Math.round(entities.reduce((s, e) => s + e.compositeScore, 0) / entities.length);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {showWelcome && <WelcomeOverlay onDismiss={() => setShowWelcome(false)} />}

      {/* Header */}
      <header className="flex-shrink-0 border-b border-[#2A3640] px-5 py-3 flex items-center justify-between bg-[#0D1418]/95 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <h1 className="text-base font-bold tracking-tight">
            <span className="text-[#F7F7F7]">abnormal</span>
            <span className="text-[#C7E913] ml-1">ai</span>
          </h1>
          <div className="h-4 w-px bg-[#2A3640]" />
          <span className="text-xs font-medium text-[#8A9BAA]">Behavioral Signal Graph</span>
          <span className="text-[9px] font-semibold uppercase tracking-wider text-[#0D1418] bg-[#C7E913] px-2 py-0.5 rounded">MVP</span>
          <button
            onClick={() => setShowWelcome(true)}
            className="text-[11px] text-[#5A6B7A] hover:text-[#8A9BAA] transition-colors ml-1"
            title="What is this?"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
          </button>
        </div>
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-4 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="text-[#5A6B7A]">Entities</span>
              <span className="font-semibold text-[#F7F7F7]">{entities.length}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#5A6B7A]">Avg Score</span>
              <span className="font-semibold text-[#FF8D07]">{avgScore}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#5A6B7A]">High Risk</span>
              <span className="font-semibold text-[#CD1986]">{highRisk}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full bg-[#C7E913]"
              style={{
                animation: "pulse 2s ease-in-out infinite",
              }}
            />
            <span className="text-[11px] text-[#C7E913] font-medium">Live</span>
          </div>
        </div>
      </header>

      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }`}</style>

      {/* Main */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Graph + Query + Alerts */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Graph + Query Row */}
          <div className="flex-1 flex overflow-hidden">
            {/* Graph */}
            <div className="flex-1 bg-[#0D1418] relative">
              <GraphCanvas />
              {/* Legend */}
              <div className="absolute bottom-3 left-3 flex gap-3 bg-[#0D1418]/90 backdrop-blur-sm rounded-lg px-3 py-2 border border-[#2A3640]">
                {[
                  { label: "User", color: "#6863F2" },
                  { label: "Vendor", color: "#51D5C8" },
                  { label: "Account", color: "#C7E913" },
                  { label: "Domain", color: "#FF8D07" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-[10px] text-[#5A6B7A]">{item.label}</span>
                  </div>
                ))}
              </div>
              {/* Hint */}
              {!selectedEntityId && (
                <div className="absolute top-3 left-1/2 -translate-x-1/2 text-[11px] text-[#3A4B5A] bg-[#0D1418]/80 px-3 py-1.5 rounded-lg border border-[#2A3640]/50">
                  Click a node to inspect. Drag to reposition.
                </div>
              )}
            </div>
            {/* Query Builder */}
            <div className="w-[260px] flex-shrink-0 border-l border-[#2A3640] p-3">
              <QueryBuilder />
            </div>
          </div>
          {/* Alerts Row */}
          <div className="flex-shrink-0 border-t border-[#2A3640] p-3">
            <AlertConfig />
          </div>
        </div>

        {/* Right: Detail Panel */}
        {selectedEntityId && <EntityDetailPanel />}
      </div>
    </div>
  );
}
