"use client";

import { useGraph } from "@/lib/graph-context";
import GraphCanvas from "@/components/graph-canvas";
import EntityDetailPanel from "@/components/entity-detail-panel";
import QueryBuilder from "@/components/query-builder";
import AlertConfig from "@/components/alert-config";

export default function Home() {
  const { selectedEntityId, tick, entities } = useGraph();

  const highRisk = entities.filter((e) => e.compositeScore > 70).length;
  const avgScore = Math.round(entities.reduce((s, e) => s + e.compositeScore, 0) / entities.length);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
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
