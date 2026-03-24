import { Entity, Edge, EntityDetail, AlertConfig, QueryParams, SignalDomain } from "./types";

const W = 700;
const H = 500;

function rp(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export const entities: Entity[] = [
  { id: "u1", name: "J. Chen", type: "user", compositeScore: 23, signalCount: 2104, tags: ["Normal Activity", "Verified"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "u2", name: "S. Kowalski", type: "user", compositeScore: 61, signalCount: 1872, tags: ["Anomalous Login", "Watch"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "u3", name: "M. Rivera", type: "user", compositeScore: 15, signalCount: 943, tags: ["Normal Activity"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "u4", name: "P. Patel", type: "user", compositeScore: 78, signalCount: 3201, tags: ["Credential Risk", "MFA Bypass"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "u5", name: "D. Kim", type: "user", compositeScore: 34, signalCount: 1567, tags: ["Normal Activity"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "v1", name: "Acme Corp", type: "vendor", compositeScore: 67, signalCount: 847, tags: ["Invoice Anomaly", "Identity Drift"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "v2", name: "Globex Partners", type: "vendor", compositeScore: 84, signalCount: 1563, tags: ["Account Compromise", "Urgency"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "v3", name: "Initech Solutions", type: "vendor", compositeScore: 29, signalCount: 612, tags: ["Verified Vendor"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "v4", name: "Northwind Analytics", type: "vendor", compositeScore: 52, signalCount: 438, tags: ["Pattern Change"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "a1", name: "Meridian Health", type: "account", compositeScore: 71, signalCount: 4521, tags: ["Elevated Risk", "Active Deal"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "a2", name: "Apex Financial", type: "account", compositeScore: 38, signalCount: 2890, tags: ["Stable", "Enterprise"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "a3", name: "Summit Tech", type: "account", compositeScore: 55, signalCount: 1934, tags: ["Onboarding", "Monitoring"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "d1", name: "acme-corp.io", type: "domain", compositeScore: 41, signalCount: 312, tags: ["DNS Change", "Monitoring"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "d2", name: "globex.dev", type: "domain", compositeScore: 76, signalCount: 289, tags: ["SPF Failure", "New Infrastructure"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
  { id: "d3", name: "initech.com", type: "domain", compositeScore: 12, signalCount: 198, tags: ["Verified"], x: rp(100, W - 100), y: rp(100, H - 100), vx: 0, vy: 0 },
];

export const edges: Edge[] = [
  { source: "u1", target: "v1", signalDomain: "communication", weight: 0.8, label: "communicates_with" },
  { source: "u1", target: "a2", signalDomain: "behavioral", weight: 0.6, label: "belongs_to_account" },
  { source: "u2", target: "v2", signalDomain: "communication", weight: 0.9, label: "communicates_with" },
  { source: "u2", target: "a1", signalDomain: "behavioral", weight: 0.7, label: "belongs_to_account" },
  { source: "u3", target: "v3", signalDomain: "communication", weight: 0.5, label: "communicates_with" },
  { source: "u3", target: "a2", signalDomain: "behavioral", weight: 0.4, label: "belongs_to_account" },
  { source: "u4", target: "v2", signalDomain: "communication", weight: 0.85, label: "communicates_with" },
  { source: "u4", target: "a1", signalDomain: "identity", weight: 0.9, label: "authenticates_as" },
  { source: "u5", target: "v4", signalDomain: "communication", weight: 0.6, label: "communicates_with" },
  { source: "u5", target: "a3", signalDomain: "behavioral", weight: 0.5, label: "belongs_to_account" },
  { source: "v1", target: "d1", signalDomain: "domain", weight: 0.95, label: "manages_domain" },
  { source: "v2", target: "d2", signalDomain: "domain", weight: 0.9, label: "manages_domain" },
  { source: "v3", target: "d3", signalDomain: "domain", weight: 0.85, label: "manages_domain" },
  { source: "v1", target: "a1", signalDomain: "communication", weight: 0.7, label: "invoices_to" },
  { source: "v2", target: "a1", signalDomain: "communication", weight: 0.8, label: "invoices_to" },
  { source: "v2", target: "a3", signalDomain: "communication", weight: 0.6, label: "invoices_to" },
  { source: "v4", target: "a3", signalDomain: "communication", weight: 0.55, label: "invoices_to" },
  { source: "v3", target: "a2", signalDomain: "communication", weight: 0.65, label: "invoices_to" },
  { source: "u1", target: "u2", signalDomain: "communication", weight: 0.4, label: "communicates_with" },
  { source: "u4", target: "u2", signalDomain: "identity", weight: 0.3, label: "shared_session" },
  { source: "d1", target: "a2", signalDomain: "domain", weight: 0.5, label: "sends_to" },
  { source: "d2", target: "a1", signalDomain: "domain", weight: 0.75, label: "sends_to" },
];

function generateTimeSeries(base: number, volatility: number, trend: number): { day: number; score: number }[] {
  const points: { day: number; score: number }[] = [];
  let current = base - trend * 15;
  for (let i = 1; i <= 30; i++) {
    current += trend + (Math.random() - 0.5) * volatility;
    current = Math.max(0, Math.min(100, current));
    points.push({ day: i, score: Math.round(current) });
  }
  return points;
}

const entityDetails: Record<string, Omit<EntityDetail, "entity">> = {
  u1: {
    signals: [
      { domain: "communication", name: "Email Pattern", score: 18, confidence: 0.96, description: "Communication patterns consistent with 180-day baseline. No anomalous recipients or frequency changes.", trend: "stable" },
      { domain: "identity", name: "Auth Behavior", score: 12, confidence: 0.99, description: "All authentication events from recognized devices and locations. MFA consistently used.", trend: "stable" },
      { domain: "behavioral", name: "Graph Proximity", score: 45, confidence: 0.91, description: "Connected to Acme Corp vendor entity showing elevated risk. 1 hop from flagged activity.", trend: "rising" },
    ],
    timeSeries: generateTimeSeries(23, 8, 0.1),
    relatedEntities: [
      { entityId: "v1", relationship: "communicates_with" },
      { entityId: "a2", relationship: "belongs_to_account" },
      { entityId: "u2", relationship: "communicates_with" },
    ],
  },
  u2: {
    signals: [
      { domain: "identity", name: "Login Anomaly", score: 72, confidence: 0.87, description: "3 login attempts from unrecognized IP ranges in Eastern Europe over 48 hours. VPN usage pattern inconsistent with history.", trend: "rising" },
      { domain: "communication", name: "Email Volume", score: 58, confidence: 0.82, description: "Outbound email volume increased 180% compared to 14-day moving average. New recipients in finance department.", trend: "rising" },
      { domain: "behavioral", name: "Access Pattern", score: 44, confidence: 0.79, description: "Accessed 3 shared drives outside normal working hours. File download volume above 95th percentile.", trend: "rising" },
    ],
    timeSeries: generateTimeSeries(61, 12, 0.8),
    relatedEntities: [
      { entityId: "v2", relationship: "communicates_with" },
      { entityId: "a1", relationship: "belongs_to_account" },
      { entityId: "u1", relationship: "communicates_with" },
      { entityId: "u4", relationship: "shared_session" },
    ],
  },
  u3: {
    signals: [
      { domain: "communication", name: "Email Pattern", score: 10, confidence: 0.97, description: "Standard communication volume. All recipients within established contact graph.", trend: "stable" },
      { domain: "identity", name: "Auth Behavior", score: 8, confidence: 0.99, description: "Consistent SSO authentication from corporate network. No anomalies.", trend: "stable" },
    ],
    timeSeries: generateTimeSeries(15, 5, -0.1),
    relatedEntities: [
      { entityId: "v3", relationship: "communicates_with" },
      { entityId: "a2", relationship: "belongs_to_account" },
    ],
  },
  u4: {
    signals: [
      { domain: "identity", name: "MFA Bypass", score: 91, confidence: 0.93, description: "Session token reused from a different device fingerprint. Possible session hijacking. MFA challenge was not triggered on 2 of 5 recent logins.", trend: "rising" },
      { domain: "communication", name: "Urgency Patterns", score: 82, confidence: 0.88, description: "4 emails flagged with urgency language patterns targeting finance team. Wire transfer requests reference non-standard approval chain.", trend: "rising" },
      { domain: "behavioral", name: "Privilege Escalation", score: 68, confidence: 0.85, description: "Requested admin access to 2 new applications. OAuth scope grants include mail.read and files.readwrite.", trend: "rising" },
    ],
    timeSeries: generateTimeSeries(78, 10, 1.2),
    relatedEntities: [
      { entityId: "v2", relationship: "communicates_with" },
      { entityId: "a1", relationship: "authenticates_as" },
      { entityId: "u2", relationship: "shared_session" },
    ],
  },
  u5: {
    signals: [
      { domain: "communication", name: "Email Pattern", score: 28, confidence: 0.94, description: "Slight increase in vendor communications. All within expected parameters.", trend: "stable" },
      { domain: "identity", name: "Auth Behavior", score: 20, confidence: 0.97, description: "Normal authentication pattern. New device registered through proper enrollment flow.", trend: "stable" },
    ],
    timeSeries: generateTimeSeries(34, 6, 0),
    relatedEntities: [
      { entityId: "v4", relationship: "communicates_with" },
      { entityId: "a3", relationship: "belongs_to_account" },
    ],
  },
  v1: {
    signals: [
      { domain: "identity", name: "Auth Drift", score: 72, confidence: 0.89, description: "Authentication pattern shifted from SSO to direct login over past 72 hours. 3 failed MFA attempts from new geolocation.", trend: "rising" },
      { domain: "communication", name: "Invoice Anomaly", score: 88, confidence: 0.94, description: "Invoice frequency increased 340% compared to 90-day baseline. Recipient list expanded to include finance team members not in prior communication graph.", trend: "rising" },
      { domain: "domain", name: "Domain Health", score: 22, confidence: 0.97, description: "Domain reputation stable. SPF/DKIM/DMARC records consistent with 6-month baseline. No infrastructure changes.", trend: "stable" },
    ],
    timeSeries: generateTimeSeries(67, 14, 0.9),
    relatedEntities: [
      { entityId: "u1", relationship: "communicates_with" },
      { entityId: "d1", relationship: "manages_domain" },
      { entityId: "a1", relationship: "invoices_to" },
    ],
  },
  v2: {
    signals: [
      { domain: "communication", name: "Volume Spike", score: 92, confidence: 0.96, description: "Outbound email volume increased 580% in 7 days. Content analysis shows urgency language consistent with BEC templates.", trend: "rising" },
      { domain: "identity", name: "Account Takeover", score: 87, confidence: 0.92, description: "3 users within this vendor accessed shared resources from previously unseen IP ranges within 48 hours.", trend: "rising" },
      { domain: "domain", name: "Infrastructure Change", score: 71, confidence: 0.85, description: "New mail routing infrastructure detected. SPF record updated to include unfamiliar IP ranges.", trend: "rising" },
    ],
    timeSeries: generateTimeSeries(84, 10, 1.5),
    relatedEntities: [
      { entityId: "u2", relationship: "communicates_with" },
      { entityId: "u4", relationship: "communicates_with" },
      { entityId: "d2", relationship: "manages_domain" },
      { entityId: "a1", relationship: "invoices_to" },
      { entityId: "a3", relationship: "invoices_to" },
    ],
  },
  v3: {
    signals: [
      { domain: "communication", name: "Email Pattern", score: 18, confidence: 0.95, description: "Standard vendor communication cadence. All invoices match historical patterns.", trend: "stable" },
      { domain: "domain", name: "Domain Health", score: 10, confidence: 0.99, description: "Clean domain reputation. All authentication records valid and consistent.", trend: "stable" },
    ],
    timeSeries: generateTimeSeries(29, 6, -0.2),
    relatedEntities: [
      { entityId: "u3", relationship: "communicates_with" },
      { entityId: "d3", relationship: "manages_domain" },
      { entityId: "a2", relationship: "invoices_to" },
    ],
  },
  v4: {
    signals: [
      { domain: "communication", name: "Recipient Change", score: 55, confidence: 0.83, description: "New contacts added to communication graph. 2 previously unseen recipients in engineering department.", trend: "rising" },
      { domain: "behavioral", name: "Pattern Shift", score: 48, confidence: 0.78, description: "Communication timing shifted from business hours to evening. May indicate timezone change or automation.", trend: "rising" },
    ],
    timeSeries: generateTimeSeries(52, 10, 0.5),
    relatedEntities: [
      { entityId: "u5", relationship: "communicates_with" },
      { entityId: "a3", relationship: "invoices_to" },
    ],
  },
  a1: {
    signals: [
      { domain: "behavioral", name: "Risk Concentration", score: 82, confidence: 0.91, description: "Multiple high-risk entities connected to this account. 2 vendor entities and 1 user entity show elevated behavioral signals simultaneously.", trend: "rising" },
      { domain: "communication", name: "Inbound Volume", score: 71, confidence: 0.88, description: "Inbound vendor communications to this account increased 240% in past 14 days. 3 new sender domains detected.", trend: "rising" },
      { domain: "identity", name: "Access Anomaly", score: 65, confidence: 0.84, description: "2 account users showing concurrent anomalous authentication patterns. Possible coordinated compromise.", trend: "rising" },
    ],
    timeSeries: generateTimeSeries(71, 12, 1.0),
    relatedEntities: [
      { entityId: "u2", relationship: "has_member" },
      { entityId: "u4", relationship: "has_member" },
      { entityId: "v1", relationship: "receives_from" },
      { entityId: "v2", relationship: "receives_from" },
      { entityId: "d2", relationship: "receives_from" },
    ],
  },
  a2: {
    signals: [
      { domain: "behavioral", name: "Activity Pattern", score: 25, confidence: 0.95, description: "Normal activity levels across all account members. No anomalous patterns detected.", trend: "stable" },
      { domain: "communication", name: "Vendor Health", score: 18, confidence: 0.93, description: "All connected vendors show stable behavioral signals. Communication patterns within baseline.", trend: "stable" },
    ],
    timeSeries: generateTimeSeries(38, 7, -0.1),
    relatedEntities: [
      { entityId: "u1", relationship: "has_member" },
      { entityId: "u3", relationship: "has_member" },
      { entityId: "v3", relationship: "receives_from" },
      { entityId: "d1", relationship: "receives_from" },
    ],
  },
  a3: {
    signals: [
      { domain: "behavioral", name: "Onboarding Risk", score: 58, confidence: 0.82, description: "New account with limited behavioral baseline. Risk scoring has higher uncertainty during onboarding window.", trend: "stable" },
      { domain: "communication", name: "Vendor Diversity", score: 48, confidence: 0.79, description: "2 active vendor relationships. One vendor (Globex Partners) shows elevated risk signals that may affect this account.", trend: "rising" },
    ],
    timeSeries: generateTimeSeries(55, 9, 0.3),
    relatedEntities: [
      { entityId: "u5", relationship: "has_member" },
      { entityId: "v2", relationship: "receives_from" },
      { entityId: "v4", relationship: "receives_from" },
    ],
  },
  d1: {
    signals: [
      { domain: "domain", name: "DNS Change", score: 52, confidence: 0.85, description: "MX record change detected 5 days ago. New mail routing through previously unassociated infrastructure. Consistent with provider migration.", trend: "stable" },
      { domain: "domain", name: "Authentication Records", score: 15, confidence: 0.98, description: "DMARC policy at p=reject. SPF updated for new provider. DKIM signatures valid.", trend: "stable" },
    ],
    timeSeries: generateTimeSeries(41, 8, 0),
    relatedEntities: [
      { entityId: "v1", relationship: "managed_by" },
      { entityId: "a2", relationship: "sends_to" },
    ],
  },
  d2: {
    signals: [
      { domain: "domain", name: "SPF Failure", score: 81, confidence: 0.90, description: "12% of outbound emails failing SPF validation from new IP ranges not included in SPF record. Possible unauthorized sending infrastructure.", trend: "rising" },
      { domain: "domain", name: "Certificate Anomaly", score: 68, confidence: 0.86, description: "New TLS certificate issued by different CA than historical baseline. Certificate transparency logs show 3 new certificates in 7 days.", trend: "rising" },
    ],
    timeSeries: generateTimeSeries(76, 11, 1.0),
    relatedEntities: [
      { entityId: "v2", relationship: "managed_by" },
      { entityId: "a1", relationship: "sends_to" },
    ],
  },
  d3: {
    signals: [
      { domain: "domain", name: "Domain Health", score: 8, confidence: 0.99, description: "Clean domain with no anomalies. All records consistent with 12-month baseline. No WHOIS changes.", trend: "stable" },
    ],
    timeSeries: generateTimeSeries(12, 4, -0.1),
    relatedEntities: [
      { entityId: "v3", relationship: "managed_by" },
    ],
  },
};

export function getEntityDetail(id: string): EntityDetail | null {
  const entity = entities.find((e) => e.id === id);
  const detail = entityDetails[id];
  if (!entity || !detail) return null;
  return { entity, ...detail };
}

export function getInitialAlerts(): AlertConfig[] {
  return [
    { id: "alt1", name: "Vendor Risk Threshold", entityType: "vendor", signalDomain: "communication", threshold: 70, window: "24h", status: "triggered", lastTriggered: "2 min ago" },
    { id: "alt2", name: "Account Compromise", entityType: "account", signalDomain: "identity", threshold: 80, window: "6h", status: "active" },
    { id: "alt3", name: "Domain Infrastructure", entityType: "domain", signalDomain: "domain", threshold: 75, window: "12h", status: "triggered", lastTriggered: "18 min ago" },
  ];
}

export function filterByQuery(params: QueryParams): { entities: Entity[]; edges: Edge[] } {
  let filteredEntities = entities;
  if (params.entityType !== "all") {
    filteredEntities = entities.filter((e) => e.type === params.entityType);
  }

  const filteredIds = new Set(filteredEntities.map((e) => e.id));

  // Add connected entities up to traversal depth
  for (let depth = 0; depth < params.traversalDepth; depth++) {
    const newIds = new Set(filteredIds);
    edges.forEach((edge) => {
      if (edge.weight < params.minWeight) return;
      if (!params.signalDomains.includes(edge.signalDomain)) return;
      if (filteredIds.has(edge.source)) newIds.add(edge.target);
      if (filteredIds.has(edge.target)) newIds.add(edge.source);
    });
    newIds.forEach((id) => filteredIds.add(id));
  }

  const resultEntities = entities.filter((e) => filteredIds.has(e.id));
  const resultEdges = edges.filter(
    (e) =>
      filteredIds.has(e.source) &&
      filteredIds.has(e.target) &&
      e.weight >= params.minWeight &&
      params.signalDomains.includes(e.signalDomain)
  );

  return { entities: resultEntities, edges: resultEdges };
}
