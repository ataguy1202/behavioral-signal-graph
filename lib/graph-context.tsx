"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { Entity, Edge, AlertConfig, QueryParams, SignalDomain } from "./types";
import { entities as initialEntities, edges as allEdges, getInitialAlerts, filterByQuery } from "./mock-data";

interface GraphState {
  entities: Entity[];
  edges: Edge[];
  alerts: AlertConfig[];
  selectedEntityId: string | null;
  selectEntity: (id: string | null) => void;
  queryParams: QueryParams;
  setQueryParams: (params: Partial<QueryParams>) => void;
  filteredEntities: Entity[];
  filteredEdges: Edge[];
  addAlert: (alert: Omit<AlertConfig, "id">) => void;
  toggleAlert: (id: string) => void;
  deleteAlert: (id: string) => void;
  tick: number;
}

const GraphContext = createContext<GraphState | null>(null);

const defaultQuery: QueryParams = {
  entityType: "all",
  signalDomains: ["identity", "communication", "domain", "behavioral"] as SignalDomain[],
  timeWindow: "30d",
  traversalDepth: 2,
  minWeight: 0.3,
};

export function GraphProvider({ children }: { children: ReactNode }) {
  const [entitiesState, setEntities] = useState<Entity[]>(initialEntities);
  const [alerts, setAlerts] = useState<AlertConfig[]>(getInitialAlerts());
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);
  const [queryParams, setQueryParamsState] = useState<QueryParams>(defaultQuery);
  const [tick, setTick] = useState(0);

  // Simulated live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => t + 1);
      setEntities((prev) => {
        const next = [...prev];
        const count = 2 + Math.floor(Math.random() * 2);
        for (let i = 0; i < count; i++) {
          const idx = Math.floor(Math.random() * next.length);
          const entity = { ...next[idx] };
          entity.compositeScore = Math.max(0, Math.min(100, entity.compositeScore + Math.round((Math.random() - 0.45) * 4)));
          next[idx] = entity;
        }
        return next;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const selectEntity = useCallback((id: string | null) => {
    setSelectedEntityId(id);
  }, []);

  const setQueryParams = useCallback((params: Partial<QueryParams>) => {
    setQueryParamsState((prev) => ({ ...prev, ...params }));
  }, []);

  const addAlert = useCallback((alert: Omit<AlertConfig, "id">) => {
    setAlerts((prev) => [...prev, { ...alert, id: `alt${Date.now()}` }]);
  }, []);

  const toggleAlert = useCallback((id: string) => {
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: a.status === "paused" ? "active" : "paused" } : a
      )
    );
  }, []);

  const deleteAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const { entities: filteredEntities, edges: filteredEdges } = filterByQuery(queryParams);

  return (
    <GraphContext.Provider
      value={{
        entities: entitiesState,
        edges: allEdges,
        alerts,
        selectedEntityId,
        selectEntity,
        queryParams,
        setQueryParams,
        filteredEntities,
        filteredEdges,
        addAlert,
        toggleAlert,
        deleteAlert,
        tick,
      }}
    >
      {children}
    </GraphContext.Provider>
  );
}

export function useGraph() {
  const ctx = useContext(GraphContext);
  if (!ctx) throw new Error("useGraph must be used within GraphProvider");
  return ctx;
}
