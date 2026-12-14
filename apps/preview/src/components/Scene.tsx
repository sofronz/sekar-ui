import * as React from "react";

/**
 * Latar dekoratif (v1 · boxy, single accent).
 *
 * Terdiri dari:
 *   1. Pola titik halus (`.k-dots`)
 *   2. Blok persegi mengapung — semuanya sudut 0px (konsisten "kotak")
 *   3. Sorotan lembut ungu yang mengikuti kursor
 */

/** Satu blok dekoratif. Posisi dalam persen viewport, ukuran dalam px. */
interface Block {
  x: number;
  y: number;
  w: number;
  h: number;
  tone: "accent" | "lav" | "surface";
  opacity: number;
  delay: number;
}

const BLOCKS: Block[] = [
  { x: 4, y: 12, w: 96, h: 96, tone: "accent", opacity: 0.10, delay: 0 },
  { x: 16, y: 72, w: 72, h: 72, tone: "lav", opacity: 0.14, delay: 1.4 },
  { x: 38, y: 4, w: 140, h: 56, tone: "surface", opacity: 0.6, delay: 0.7 },
  { x: 60, y: 16, w: 64, h: 64, tone: "accent", opacity: 0.08, delay: 2.1 },
  { x: 82, y: 8, w: 88, h: 88, tone: "lav", opacity: 0.12, delay: 1.1 },
  { x: 90, y: 58, w: 112, h: 48, tone: "accent", opacity: 0.08, delay: 2.6 },
  { x: 72, y: 82, w: 84, h: 84, tone: "surface", opacity: 0.55, delay: 0.4 },
  { x: 32, y: 90, w: 56, h: 56, tone: "lav", opacity: 0.16, delay: 1.9 },
];

const TONE: Record<Block["tone"], string> = {
  accent: "var(--k-color-accent-soft)",
  lav: "var(--k-color-lav)",
  surface: "var(--k-color-surface)",
};

export function Scene() {
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        el.style.setProperty("--k-torch-x", `${event.clientX}px`);
        el.style.setProperty("--k-torch-y", `${event.clientY}px`);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* 1. Pola titik */}
      <div className="k-dots" />

      {/* 2. Blok persegi mengapung (radius 0) */}
      {BLOCKS.map((block, index) => (
        <div
          key={index}
          className="k-float absolute border-2"
          style={{
            left: `${block.x}%`,
            top: `${block.y}%`,
            width: `${block.w}px`,
            height: `${block.h}px`,
            borderColor: "var(--k-color-border)",
            backgroundColor: TONE[block.tone],
            boxShadow: "var(--k-pop-sm)",
            opacity: block.opacity,
            animationDelay: `${block.delay}s`,
          }}
        />
      ))}

      {/* 3. Sorotan ungu mengikuti kursor */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(420px circle at var(--k-torch-x, 50%) var(--k-torch-y, 12%), var(--k-color-accent-soft), transparent 72%)",
          opacity: 0.85,
        }}
      />
    </div>
  );
}
