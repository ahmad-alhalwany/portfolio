import React from "react";
import { cn } from "@/lib/utils";

type SpotlightProps = {
  className?: string;
  fill?: string;
};

/** Lightweight GPU-composited radial glow (replaces heavy SVG feGaussianBlur). */
export const Spotlight = ({ className, fill = "rgba(139, 92, 246, 0.18)" }: SpotlightProps) => {
  const color =
    fill === "white"
      ? "rgba(255, 255, 255, 0.12)"
      : fill === "purple"
        ? "rgba(139, 92, 246, 0.22)"
        : fill === "blue"
          ? "rgba(59, 130, 246, 0.16)"
          : fill === "cyan"
            ? "rgba(6, 182, 212, 0.14)"
            : fill;

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute z-0 h-[36rem] w-[36rem] rounded-full opacity-75 blur-[110px] will-change-transform",
        className
      )}
      style={{
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      }}
    />
  );
};
