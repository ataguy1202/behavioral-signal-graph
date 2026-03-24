export type EntityType = "user" | "vendor" | "account" | "domain";
export type SignalDomain = "identity" | "communication" | "domain" | "behavioral";
export type AlertStatus = "active" | "triggered" | "paused";

export interface Entity {
  id: string;
  name: string;
  type: EntityType;
  compositeScore: number;
  signalCount: number;
  tags: string[];
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export interface Edge {
  source: string;
  target: string;
  signalDomain: SignalDomain;
  weight: number;
  label: string;
}

export interface Signal {
  domain: SignalDomain;
  name: string;
  score: number;
  confidence: number;
  description: string;
  trend: "rising" | "falling" | "stable";
}

export interface TimeSeriesPoint {
  day: number;
  score: number;
}

export interface EntityDetail {
  entity: Entity;
  signals: Signal[];
  timeSeries: TimeSeriesPoint[];
  relatedEntities: { entityId: string; relationship: string }[];
}

export interface AlertConfig {
  id: string;
  name: string;
  entityType: EntityType;
  signalDomain: SignalDomain;
  threshold: number;
  window: string;
  status: AlertStatus;
  lastTriggered?: string;
}

export interface QueryParams {
  entityType: EntityType | "all";
  signalDomains: SignalDomain[];
  timeWindow: "7d" | "14d" | "30d" | "90d";
  traversalDepth: 1 | 2 | 3;
  minWeight: number;
}
