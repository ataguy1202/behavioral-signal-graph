"use client";

import { useGraph } from "@/lib/graph-context";
import { getEntityDetail } from "@/lib/mock-data";
import { scoreColorHex, domainColorHex, entityTypeColor } from "@/lib/utils";
import { Signal, TimeSeriesPoint } from "@/lib/types";
import { useEffect, useState } from "react";

function Gauge({ score }: { score: number }) {
  const [animScore, setAnimScore] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setAnimScore(score), 50);
    return () => clearTimeout(t);
  }, [score]);

  const color = scoreColorHex(score);
  const radius = 60;
  const circumference = Math.PI * radius;
  const offset = circumference - (animScore / 100) * circumference;

  return (
    <svg width="160" height="100" viewBox="0 0 160 100">
      <path
        d="M 10 90 A 60 60 0 0 1 150 90"
        fill="none"
        stroke="#2A3640"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M 10 90 A 60 60 0 0 1 150 90"
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 0.8s ease-out" }}
      />
      <text x="80" y="80" textAnchor="middle" fill={color} fontSize="32" fontWeight="700" fontFamily="Inter, system-ui">
        {score}
      </text>
      <text x="80" y="96" textAnchor="middle" fill="#5A6B7A" fontSize="10" fontFamily="Inter, system-ui">
        RISK SCORE
      </text>
    </svg>
  );
}

function Sparkline({ data }: { data: TimeSeriesPoint[] }) {
  const width = 280;
  const height = 64;
  const padding = 4;
  const max = Math.max(...data.map((d) => d.score), 1);
  const min = Math.min(...data.map((d) => d.score));
  const range = max - min || 1;

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((d.score - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  });

  const lastPoint = data[data.length - 1];
  const color = scoreColorHex(lastPoint.score);

  return (
    <svg width={width} height={height + 20} viewBox={`0 0 ${width} ${height + 20}`}>
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`${padding},${height - padding} ${points.join(" ")} ${width - padding},${height - padding}`}
        fill="url(#sparkFill)"
      />
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <text x={padding} y={height + 14} fill="#5A6B7A" fontSize="9" fontFamily="Inter, system-ui">30d ago</text>
      <text x={width - padding} y={height + 14} fill="#5A6B7A" fontSize="9" fontFamily="Inter, system-ui" textAnchor="end">Today</text>
    </svg>
  );
}

function SignalRow({ signal }: { signal: Signal }) {
  const color = domainColorHex(signal.domain);
  const barColor = scoreColorHex(signal.score);
  const trendArrow = signal.trend === "rising" ? "\u2191" : signal.trend === "falling" ? "\u2193" : "\u2192";

  return (
    <div className="py-3 border-b border-[#2A3640]/50 last:border-0">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
          <span className="text-xs font-medium text-[#F7F7F7]">{signal.name}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#1A232A] text-[#5A6B7A]">{signal.domain}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold" style={{ color: barColor }}>{signal.score}</span>
          <span className="text-xs" style={{ color: signal.trend === "rising" ? "#CD1986" : signal.trend === "falling" ? "#C7E913" : "#5A6B7A" }}>{trendArrow}</span>
        </div>
      </div>
      <div className="w-full h-1.5 rounded-full bg-[#2A3640] mb-2">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${signal.score}%`, backgroundColor: barColor }}
        />
      </div>
      <p className="text-[11px] text-[#5A6B7A] leading-relaxed">{signal.description}</p>
      <p className="text-[10px] text-[#3A4B5A] mt-1">Confidence: {signal.confidence.toFixed(2)}</p>
    </div>
  );
}

export default function EntityDetailPanel() {
  const { selectedEntityId, selectEntity, entities } = useGraph();

  if (!selectedEntityId) return null;

  const detail = getEntityDetail(selectedEntityId);
  if (!detail) return null;

  const liveEntity = entities.find((e) => e.id === selectedEntityId);
  const currentScore = liveEntity?.compositeScore ?? detail.entity.compositeScore;

  return (
    <div className="w-[380px] h-full border-l border-[#2A3640] bg-[#131B21] overflow-y-auto flex-shrink-0 animate-[slideIn_0.2s_ease-out]">
      <style>{`@keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }`}</style>

      {/* Header */}
      <div className="p-4 border-b border-[#2A3640] flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-[#F7F7F7]">{detail.entity.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <span
              className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
              style={{ backgroundColor: entityTypeColor(detail.entity.type) + "20", color: entityTypeColor(detail.entity.type) }}
            >
              {detail.entity.type}
            </span>
            <span className="text-[11px] text-[#5A6B7A]">{detail.entity.signalCount.toLocaleString()} signals</span>
          </div>
        </div>
        <button
          onClick={() => selectEntity(null)}
          className="w-8 h-8 rounded-lg bg-[#1A232A] flex items-center justify-center text-[#5A6B7A] hover:text-[#F7F7F7] hover:bg-[#2A3640] transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>
      </div>

      {/* Tags */}
      <div className="px-4 pt-3 flex flex-wrap gap-1.5">
        {detail.entity.tags.map((tag) => (
          <span key={tag} className="text-[10px] px-2 py-1 rounded bg-[#1A232A] text-[#8A9BAA] border border-[#2A3640]">{tag}</span>
        ))}
      </div>

      {/* Gauge */}
      <div className="flex justify-center py-4">
        <Gauge score={currentScore} />
      </div>

      {/* Sparkline */}
      <div className="px-4 pb-4">
        <p className="text-[11px] text-[#5A6B7A] uppercase tracking-wider font-semibold mb-2">Signal Trend</p>
        <Sparkline data={detail.timeSeries} />
      </div>

      {/* Signals */}
      <div className="px-4 pb-4">
        <p className="text-[11px] text-[#5A6B7A] uppercase tracking-wider font-semibold mb-2">Contributing Signals</p>
        {detail.signals.map((s, i) => (
          <SignalRow key={i} signal={s} />
        ))}
      </div>

      {/* Related Entities */}
      <div className="px-4 pb-6">
        <p className="text-[11px] text-[#5A6B7A] uppercase tracking-wider font-semibold mb-2">Related Entities</p>
        {detail.relatedEntities.map((rel) => {
          const relEntity = entities.find((e) => e.id === rel.entityId);
          if (!relEntity) return null;
          return (
            <button
              key={rel.entityId}
              onClick={() => selectEntity(rel.entityId)}
              className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-[#1A232A] transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entityTypeColor(relEntity.type) }} />
                <div className="text-left">
                  <p className="text-xs font-medium text-[#F7F7F7] group-hover:text-white">{relEntity.name}</p>
                  <p className="text-[10px] text-[#5A6B7A]">{rel.relationship.replace(/_/g, " ")}</p>
                </div>
              </div>
              <span className="text-xs font-semibold" style={{ color: scoreColorHex(relEntity.compositeScore) }}>
                {relEntity.compositeScore}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
