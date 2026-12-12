"use client";

import * as React from "react";
import { cn } from "../../lib/cn";

export interface ChartPoint {
  label: string;
  value: number;
}

export interface AreaChartProps {
  data: ChartPoint[];
  height?: number;
  color?: string;
  className?: string;
}

/** Chart area ringan (SVG) dengan gradien fill, tanpa dependency chart eksternal. */
export function AreaChart({
  data,
  height = 180,
  color = "var(--k-color-accent)",
  className,
}: AreaChartProps) {
  const gradientId = React.useId();
  const width = 640;
  const pad = 10;
  const values = data.map((d) => d.value);
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = max - min || 1;
  const step = data.length > 1 ? (width - pad * 2) / (data.length - 1) : 0;

  const points = data.map((d, i) => {
    const x = pad + i * step;
    const y = pad + (height - pad * 2) * (1 - (d.value - min) / range);
    return [x, y] as const;
  });

  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  const last = points[points.length - 1];
  const first = points[0];
  const area =
    first && last ? `${line} L${last[0]},${height - pad} L${first[0]},${height - pad} Z` : "";

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={cn("w-full", className)}
      style={{ height }}
      role="img"
      aria-label="Grafik area"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradientId})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="3" fill={color} />
      ))}
    </svg>
  );
}

export interface BarChartProps {
  data: ChartPoint[];
  height?: number;
  color?: string;
  className?: string;
}

/** Chart batang ringan (SVG/div) dengan gradien. */
export function BarChart({
  data,
  height = 180,
  color = "var(--k-color-accent)",
  className,
}: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={cn("flex items-end gap-2", className)} style={{ height }} role="img" aria-label="Grafik batang">
      {data.map((d, i) => (
        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
          <div
            className="w-full rounded-t-md transition-[height]"
            style={{
              height: `${Math.max((d.value / max) * 100, 2)}%`,
              background: `linear-gradient(180deg, ${color}, color-mix(in srgb, ${color} 40%, transparent))`,
            }}
            title={`${d.label}: ${d.value}`}
          />
          <span className="text-[10px] text-content-muted">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
