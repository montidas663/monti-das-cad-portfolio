"use client";

import { useEffect, useState } from "react";

/**
 * Ultra-subtle architectural drafting-table crosshair & coordinate readout.
 * Active only on fine desktop pointers and respects prefers-reduced-motion.
 */
export function DraftingCrosshair() {
  const [coords, setCoords] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const handleMove = (e: MouseEvent) => {
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY), visible: true });
    };
    const handleLeave = () => {
      setCoords((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  if (!coords.visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 hidden lg:block">
      {/* Hairline Vertical Guide */}
      <div
        className="fixed top-0 bottom-0 w-px bg-foreground/[0.055]"
        style={{ transform: `translateX(${coords.x}px)` }}
      />
      {/* Hairline Horizontal Guide */}
      <div
        className="fixed left-0 right-0 h-px bg-foreground/[0.055]"
        style={{ transform: `translateY(${coords.y}px)` }}
      />
      {/* Tiny Precision Intersection Tick */}
      <div
        className="fixed -top-[4px] -left-[4px] h-[9px] w-[9px] rounded-full border border-bronze/50"
        style={{ transform: `translate(${coords.x}px, ${coords.y}px)` }}
      />
      {/* Archival Bottom-Right Coordinate Readout */}
      <div className="fixed right-5 bottom-4 border border-hairline bg-background/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-muted backdrop-blur-sm">
        <span className="text-bronze">X</span> {String(coords.x).padStart(4, "0")}
        <span className="mx-2 text-hairline-strong">·</span>
        <span className="text-bronze">Y</span> {String(coords.y).padStart(4, "0")}
        <span className="ml-2 text-[9px] text-muted/70">MM</span>
      </div>
    </div>
  );
}
