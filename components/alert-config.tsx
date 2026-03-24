"use client";

import { useState } from "react";
import { useGraph } from "@/lib/graph-context";
import { EntityType, SignalDomain } from "@/lib/types";
import { domainColorHex, entityTypeColor } from "@/lib/utils";

export default function AlertConfig() {
  const { alerts, addAlert, toggleAlert, deleteAlert } = useGraph();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    entityType: "vendor" as EntityType,
    signalDomain: "communication" as SignalDomain,
    threshold: 70,
    window: "24h",
  });

  const statusColor = (status: string) => {
    if (status === "triggered") return "#CD1986";
    if (status === "active") return "#C7E913";
    return "#5A6B7A";
  };

  return (
    <div className="bg-[#131B21] border border-[#2A3640] rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5A6B7A]">Alert Subscriptions</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="text-[11px] font-medium px-3 py-1.5 rounded-lg bg-[#C7E91315] text-[#C7E913] border border-[#C7E91330] hover:bg-[#C7E91325] transition-colors"
        >
          {showForm ? "Cancel" : "+ New Alert"}
        </button>
      </div>

      {showForm && (
        <div className="mb-4 p-3 rounded-lg bg-[#0D1418] border border-[#2A3640] grid grid-cols-5 gap-2 items-end">
          <div>
            <label className="text-[9px] uppercase tracking-wider text-[#5A6B7A] block mb-1">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Alert name"
              className="w-full bg-[#1A232A] border border-[#2A3640] rounded px-2 py-1.5 text-[11px] text-[#F7F7F7] outline-none focus:border-[#C7E91340]"
            />
          </div>
          <div>
            <label className="text-[9px] uppercase tracking-wider text-[#5A6B7A] block mb-1">Entity</label>
            <select
              value={form.entityType}
              onChange={(e) => setForm({ ...form, entityType: e.target.value as EntityType })}
              className="w-full bg-[#1A232A] border border-[#2A3640] rounded px-2 py-1.5 text-[11px] text-[#F7F7F7] outline-none"
            >
              <option value="user">User</option>
              <option value="vendor">Vendor</option>
              <option value="account">Account</option>
              <option value="domain">Domain</option>
            </select>
          </div>
          <div>
            <label className="text-[9px] uppercase tracking-wider text-[#5A6B7A] block mb-1">Signal</label>
            <select
              value={form.signalDomain}
              onChange={(e) => setForm({ ...form, signalDomain: e.target.value as SignalDomain })}
              className="w-full bg-[#1A232A] border border-[#2A3640] rounded px-2 py-1.5 text-[11px] text-[#F7F7F7] outline-none"
            >
              <option value="identity">Identity</option>
              <option value="communication">Communication</option>
              <option value="domain">Domain</option>
              <option value="behavioral">Behavioral</option>
            </select>
          </div>
          <div>
            <label className="text-[9px] uppercase tracking-wider text-[#5A6B7A] block mb-1">Threshold</label>
            <input
              type="number"
              value={form.threshold}
              onChange={(e) => setForm({ ...form, threshold: parseInt(e.target.value) || 0 })}
              min={0}
              max={100}
              className="w-full bg-[#1A232A] border border-[#2A3640] rounded px-2 py-1.5 text-[11px] text-[#F7F7F7] outline-none"
            />
          </div>
          <button
            onClick={() => {
              if (form.name.trim()) {
                addAlert({ ...form, status: "active" });
                setForm({ name: "", entityType: "vendor", signalDomain: "communication", threshold: 70, window: "24h" });
                setShowForm(false);
              }
            }}
            className="text-[11px] font-medium px-3 py-1.5 rounded-lg bg-[#C7E913] text-[#0D1418] hover:bg-[#D4F020] transition-colors"
          >
            Create
          </button>
        </div>
      )}

      <div className="flex gap-2 overflow-x-auto pb-1">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="flex-shrink-0 bg-[#0D1418] border border-[#2A3640] rounded-lg p-3 min-w-[200px] group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: statusColor(alert.status) }} />
                <span className="text-xs font-medium text-[#F7F7F7]">{alert.name}</span>
              </div>
              <button
                onClick={() => deleteAlert(alert.id)}
                className="opacity-0 group-hover:opacity-100 text-[#5A6B7A] hover:text-[#CD1986] transition-all"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="flex items-center gap-1.5 mb-2">
              <span
                className="text-[9px] font-medium px-1.5 py-0.5 rounded"
                style={{ backgroundColor: entityTypeColor(alert.entityType) + "20", color: entityTypeColor(alert.entityType) }}
              >
                {alert.entityType}
              </span>
              <span
                className="text-[9px] font-medium px-1.5 py-0.5 rounded"
                style={{ backgroundColor: domainColorHex(alert.signalDomain) + "20", color: domainColorHex(alert.signalDomain) }}
              >
                {alert.signalDomain}
              </span>
              <span className="text-[9px] text-[#5A6B7A]">
                &gt; {alert.threshold}
              </span>
            </div>
            <div className="flex items-center justify-between">
              {alert.lastTriggered && (
                <span className="text-[9px] text-[#CD1986]">Fired {alert.lastTriggered}</span>
              )}
              {!alert.lastTriggered && <span />}
              <button
                onClick={() => toggleAlert(alert.id)}
                className="text-[9px] px-2 py-0.5 rounded text-[#5A6B7A] hover:text-[#8A9BAA] bg-[#1A232A] transition-colors"
              >
                {alert.status === "paused" ? "Resume" : "Pause"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
