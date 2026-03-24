"use client";

import { useRef, useEffect, useCallback } from "react";
import { useGraph } from "@/lib/graph-context";
import { entityTypeColor, domainColorHex, scoreColorHex } from "@/lib/utils";

export default function GraphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number>(0);
  const { entities, edges, filteredEntities, filteredEdges, selectedEntityId, selectEntity } = useGraph();

  const dragRef = useRef<{ id: string; offsetX: number; offsetY: number } | null>(null);
  const mouseDownPos = useRef<{ x: number; y: number } | null>(null);
  const nodesRef = useRef<{ id: string; x: number; y: number; vx: number; vy: number }[]>([]);

  // Initialize node positions
  useEffect(() => {
    nodesRef.current = entities.map((e) => ({
      id: e.id,
      x: e.x,
      y: e.y,
      vx: 0,
      vy: 0,
    }));
  }, [entities.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const getCanvasCoords = useCallback((e: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width / (window.devicePixelRatio || 1)),
      y: (e.clientY - rect.top) * (canvas.height / rect.height / (window.devicePixelRatio || 1)),
    };
  }, []);

  const findNode = useCallback((x: number, y: number) => {
    const nodes = nodesRef.current;
    for (let i = nodes.length - 1; i >= 0; i--) {
      const n = nodes[i];
      const dx = n.x - x;
      const dy = n.y - y;
      if (dx * dx + dy * dy < 400) return n;
    }
    return null;
  }, []);

  // Mouse handlers
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onDown = (e: MouseEvent) => {
      const pos = getCanvasCoords(e);
      mouseDownPos.current = pos;
      const node = findNode(pos.x, pos.y);
      if (node) {
        dragRef.current = { id: node.id, offsetX: pos.x - node.x, offsetY: pos.y - node.y };
      }
    };

    const onMove = (e: MouseEvent) => {
      const pos = getCanvasCoords(e);
      if (dragRef.current) {
        const node = nodesRef.current.find((n) => n.id === dragRef.current!.id);
        if (node) {
          node.x = pos.x - dragRef.current.offsetX;
          node.y = pos.y - dragRef.current.offsetY;
          node.vx = 0;
          node.vy = 0;
        }
      } else {
        const node = findNode(pos.x, pos.y);
        canvas.style.cursor = node ? "pointer" : "default";
      }
    };

    const onUp = (e: MouseEvent) => {
      const pos = getCanvasCoords(e);
      if (mouseDownPos.current) {
        const dx = pos.x - mouseDownPos.current.x;
        const dy = pos.y - mouseDownPos.current.y;
        if (dx * dx + dy * dy < 9) {
          const node = findNode(pos.x, pos.y);
          selectEntity(node ? node.id : null);
        }
      }
      dragRef.current = null;
      mouseDownPos.current = null;
    };

    canvas.addEventListener("mousedown", onDown);
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseup", onUp);
    return () => {
      canvas.removeEventListener("mousedown", onDown);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseup", onUp);
    };
  }, [getCanvasCoords, findNode, selectEntity]);

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const filteredIds = new Set(filteredEntities.map((e) => e.id));
    const filteredEdgeSet = new Set(filteredEdges.map((e) => `${e.source}-${e.target}`));

    const draw = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const W = canvas.width / dpr;
      const H = canvas.height / dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const nodes = nodesRef.current;
      const nodeMap = new Map(nodes.map((n) => [n.id, n]));

      // Force simulation
      for (let i = 0; i < nodes.length; i++) {
        if (dragRef.current && nodes[i].id === dragRef.current.id) continue;
        for (let j = i + 1; j < nodes.length; j++) {
          if (dragRef.current && nodes[j].id === dragRef.current.id) continue;
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const d2 = dx * dx + dy * dy + 1;
          const f = 800 / d2;
          const fx = dx * f;
          const fy = dy * f;
          nodes[i].vx -= fx;
          nodes[i].vy -= fy;
          nodes[j].vx += fx;
          nodes[j].vy += fy;
        }
      }

      // Edge attraction
      edges.forEach((edge) => {
        const s = nodeMap.get(edge.source);
        const t = nodeMap.get(edge.target);
        if (!s || !t) return;
        if (dragRef.current && (s.id === dragRef.current.id || t.id === dragRef.current.id)) return;
        const dx = t.x - s.x;
        const dy = t.y - s.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        const targetDist = 120;
        const f = (d - targetDist) * 0.005 * edge.weight;
        const fx = (dx / (d + 0.1)) * f;
        const fy = (dy / (d + 0.1)) * f;
        s.vx += fx;
        s.vy += fy;
        t.vx -= fx;
        t.vy -= fy;
      });

      // Center gravity + velocity update
      nodes.forEach((n) => {
        if (dragRef.current && n.id === dragRef.current.id) return;
        n.vx += (W / 2 - n.x) * 0.001;
        n.vy += (H / 2 - n.y) * 0.001;
        n.vx *= 0.92;
        n.vy *= 0.92;
        n.x += n.vx;
        n.y += n.vy;
        n.x = Math.max(30, Math.min(W - 30, n.x));
        n.y = Math.max(30, Math.min(H - 30, n.y));
      });

      // Draw edges
      edges.forEach((edge) => {
        const s = nodeMap.get(edge.source);
        const t = nodeMap.get(edge.target);
        if (!s || !t) return;

        const isFiltered = filteredEdgeSet.has(`${edge.source}-${edge.target}`);
        const isSelected = selectedEntityId === edge.source || selectedEntityId === edge.target;
        const alpha = isFiltered ? (isSelected ? 0.7 : 0.35) : 0.08;

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(t.x, t.y);
        ctx.strokeStyle = domainColorHex(edge.signalDomain);
        ctx.globalAlpha = alpha;
        ctx.lineWidth = isSelected ? edge.weight * 4 + 1 : edge.weight * 2.5 + 0.5;
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      // Draw nodes
      entities.forEach((entity) => {
        const node = nodeMap.get(entity.id);
        if (!node) return;

        const isFiltered = filteredIds.has(entity.id);
        const isSelected = selectedEntityId === entity.id;
        const baseRadius = entity.type === "vendor" ? 16 : entity.type === "account" ? 14 : entity.type === "domain" ? 10 : 12;
        const radius = isSelected ? baseRadius + 3 : baseRadius;

        // Glow for high risk
        if (entity.compositeScore > 70 && isFiltered) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius + 8, 0, Math.PI * 2);
          ctx.fillStyle = scoreColorHex(entity.compositeScore);
          ctx.globalAlpha = 0.12;
          ctx.fill();
          ctx.globalAlpha = 1;
        }

        // Node circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = entityTypeColor(entity.type);
        ctx.globalAlpha = isFiltered ? 1 : 0.15;
        ctx.fill();

        // Selected ring
        if (isSelected) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius + 3, 0, Math.PI * 2);
          ctx.strokeStyle = "#F7F7F7";
          ctx.lineWidth = 2;
          ctx.globalAlpha = 1;
          ctx.stroke();
        }

        // Label
        ctx.globalAlpha = isFiltered ? 0.9 : 0.15;
        ctx.fillStyle = "#F7F7F7";
        ctx.font = "500 11px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(entity.name, node.x, node.y + radius + 16);

        // Score badge
        if (isFiltered) {
          const scoreText = String(entity.compositeScore);
          ctx.globalAlpha = 0.9;
          ctx.font = "600 9px Inter, system-ui, sans-serif";
          ctx.fillStyle = scoreColorHex(entity.compositeScore);
          ctx.fillText(scoreText, node.x, node.y + 4);
        }

        ctx.globalAlpha = 1;
      });

      animFrameRef.current = requestAnimationFrame(draw);
    };

    animFrameRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      ro.disconnect();
    };
  }, [entities, edges, filteredEntities, filteredEdges, selectedEntityId]);

  return (
    <div ref={containerRef} className="w-full h-full min-h-[400px] relative">
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
