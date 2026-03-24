"use client";

import { useGraph } from "@/lib/graph-context";
import { EntityType, SignalDomain } from "@/lib/types";
import { domainColorHex, entityTypeColor } from "@/lib/utils";

const entityTypes: (EntityType | "all")[] = ["all", "user", "vendor", "account", "domain"];
const signalDomains: SignalDomain[] = ["identity", "communication", "domain", "behavioral"];
const timeWindows = ["7d", "14d", "30d", "90d"] as const;

export default function QueryBuilder() {
  const { queryParams, setQueryParams, filteredEntities, filteredEdges } = useGraph();

  return (
    <div className="bg-[#131B21] border border-[#2A3640] rounded-xl p-4 h-full overflow-y-auto">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5A6B7A] mb-4">Query Builder</h3>

      {/* Entity Type */}
      <div className="mb-4">
        <label className="text-[10px] uppercase tracking-wider text-[#5A6B7A] font-medium mb-2 block">Entity Type</label>
        <div className="flex flex-wrap gap-1.5">
          {entityTypes.map((t) => (
            <button
              key={t}
              onClick={() => setQueryParams({ entityType: t })}
              className="text-[11px] font-medium px-2.5 py-1.5 rounded-lg transition-all"
              style={{
                backgroundColor: queryParams.entityType === t ? (t === "all" ? "#C7E91320" : entityTypeColor(t) + "20") : "#1A232A",
                color: queryParams.entityType === t ? (t === "all" ? "#C7E913" : entityTypeColor(t)) : "#5A6B7A",
                border: `1px solid ${queryParams.entityType === t ? (t === "all" ? "#C7E91340" : entityTypeColor(t) + "40") : "#2A3640"}`,
              }}
            >
              {t === "all" ? "All" : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Signal Domains */}
      <div className="mb-4">
        <label className="text-[10px] uppercase tracking-wider text-[#5A6B7A] font-medium mb-2 block">Signal Domains</label>
        <div className="flex flex-wrap gap-1.5">
          {signalDomains.map((d) => {
            const active = queryParams.signalDomains.includes(d);
            const color = domainColorHex(d);
            return (
              <button
                key={d}
                onClick={() => {
                  const next = active
                    ? queryParams.signalDomains.filter((s) => s !== d)
                    : [...queryParams.signalDomains, d];
                  if (next.length > 0) setQueryParams({ signalDomains: next });
                }}
                className="text-[11px] font-medium px-2.5 py-1.5 rounded-lg transition-all"
                style={{
                  backgroundColor: active ? color + "20" : "#1A232A",
                  color: active ? color : "#5A6B7A",
                  border: `1px solid ${active ? color + "40" : "#2A3640"}`,
                }}
              >
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Window */}
      <div className="mb-4">
        <label className="text-[10px] uppercase tracking-wider text-[#5A6B7A] font-medium mb-2 block">Time Window</label>
        <div className="flex gap-1">
          {timeWindows.map((w) => (
            <button
              key={w}
              onClick={() => setQueryParams({ timeWindow: w })}
              className="flex-1 text-[11px] font-medium py-1.5 rounded-lg transition-all"
              style={{
                backgroundColor: queryParams.timeWindow === w ? "#C7E91320" : "#1A232A",
                color: queryParams.timeWindow === w ? "#C7E913" : "#5A6B7A",
                border: `1px solid ${queryParams.timeWindow === w ? "#C7E91340" : "#2A3640"}`,
              }}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      {/* Traversal Depth */}
      <div className="mb-4">
        <label className="text-[10px] uppercase tracking-wider text-[#5A6B7A] font-medium mb-2 block">
          Traversal Depth: <span className="text-[#8A9BAA]">{queryParams.traversalDepth} hop{queryParams.traversalDepth > 1 ? "s" : ""}</span>
        </label>
        <div className="flex gap-1">
          {([1, 2, 3] as const).map((d) => (
            <button
              key={d}
              onClick={() => setQueryParams({ traversalDepth: d })}
              className="flex-1 text-[11px] font-medium py-1.5 rounded-lg transition-all"
              style={{
                backgroundColor: queryParams.traversalDepth === d ? "#51D5C820" : "#1A232A",
                color: queryParams.traversalDepth === d ? "#51D5C8" : "#5A6B7A",
                border: `1px solid ${queryParams.traversalDepth === d ? "#51D5C840" : "#2A3640"}`,
              }}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Min Weight */}
      <div className="mb-5">
        <label className="text-[10px] uppercase tracking-wider text-[#5A6B7A] font-medium mb-2 block">
          Min Edge Weight: <span className="text-[#8A9BAA]">{queryParams.minWeight.toFixed(1)}</span>
        </label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={queryParams.minWeight}
          onChange={(e) => setQueryParams({ minWeight: parseFloat(e.target.value) })}
          className="w-full h-1 bg-[#2A3640] rounded-full appearance-none cursor-pointer accent-[#C7E913]"
        />
        <div className="flex justify-between text-[9px] text-[#3A4B5A] mt-1">
          <span>0.0</span>
          <span>1.0</span>
        </div>
      </div>

      {/* Results */}
      <div className="pt-3 border-t border-[#2A3640]">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-[#5A6B7A]">Entities</span>
          <span className="text-[#C7E913] font-semibold">{filteredEntities.length}</span>
        </div>
        <div className="flex items-center justify-between text-[11px] mt-1">
          <span className="text-[#5A6B7A]">Connections</span>
          <span className="text-[#51D5C8] font-semibold">{filteredEdges.length}</span>
        </div>
      </div>
    </div>
  );
}
