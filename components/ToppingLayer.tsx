"use client";

import type { ToppingId } from "@/lib/toppings";

type Piece = { top: string; left: string; size: number; rotate: number; color: string };

const layouts: Record<ToppingId, Piece[]> = {
  sprinkles: [
    { top: "8%", left: "30%", size: 7, rotate: 20, color: "#F16D86" },
    { top: "18%", left: "62%", size: 7, rotate: -25, color: "#5FC9B4" },
    { top: "30%", left: "22%", size: 7, rotate: 60, color: "#FFB347" },
    { top: "12%", left: "48%", size: 7, rotate: -10, color: "#7267D6" },
    { top: "34%", left: "58%", size: 7, rotate: 40, color: "#F16D86" },
    { top: "22%", left: "38%", size: 7, rotate: -55, color: "#FFB347" },
  ],
  chocoChips: [
    { top: "10%", left: "35%", size: 5, rotate: 0, color: "#4A3222" },
    { top: "22%", left: "55%", size: 5, rotate: 0, color: "#4A3222" },
    { top: "16%", left: "48%", size: 4, rotate: 0, color: "#4A3222" },
    { top: "30%", left: "32%", size: 5, rotate: 0, color: "#4A3222" },
    { top: "34%", left: "60%", size: 4, rotate: 0, color: "#4A3222" },
  ],
  crushedNuts: [
    { top: "12%", left: "34%", size: 6, rotate: 15, color: "#B98F5E" },
    { top: "26%", left: "52%", size: 6, rotate: -20, color: "#A97C4A" },
    { top: "18%", left: "60%", size: 5, rotate: 35, color: "#B98F5E" },
    { top: "32%", left: "38%", size: 5, rotate: -10, color: "#A97C4A" },
  ],
  marshmallows: [
    { top: "10%", left: "40%", size: 7, rotate: 0, color: "#FFFDF8" },
    { top: "24%", left: "56%", size: 6, rotate: 0, color: "#FFFDF8" },
    { top: "18%", left: "30%", size: 6, rotate: 0, color: "#FFFDF8" },
    { top: "32%", left: "48%", size: 6, rotate: 0, color: "#FFFDF8" },
  ],
  caramelDrizzle: [],
  cherry: [],
};

export default function ToppingLayer({
  selected,
  animate,
}: {
  selected: ToppingId[];
  animate: boolean;
}) {
  return (
    <div className="pointer-events-none absolute inset-0">
      {selected.includes("caramelDrizzle") && (
        <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path
            d="M6 14 C 18 22, 14 8, 26 16 C 38 24, 34 6, 46 14 C 54 20, 50 10, 58 16"
            fill="none"
            stroke="#C6811F"
            strokeWidth="2.5"
            strokeLinecap="round"
            className={[
              "transition-all duration-500 ease-out",
              animate ? "opacity-100" : "opacity-0",
            ].join(" ")}
            style={{
              strokeDasharray: 120,
              strokeDashoffset: animate ? 0 : 120,
              transitionDelay: "700ms",
            }}
          />
        </svg>
      )}

      {selected.includes("cherry") && (
        <div
          className={[
            "absolute h-4 w-4 rounded-full border border-white/70 bg-cherry shadow-sm transition-all duration-400 ease-out",
            animate ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0",
          ].join(" ")}
          style={{ top: "0%", left: "44%", transitionDelay: "650ms" }}
          aria-hidden="true"
        >
          <span className="absolute -top-1.5 left-1/2 h-2 w-[2px] -translate-x-1/2 bg-steel-700" />
        </div>
      )}

      {selected
        .filter((id) => id !== "caramelDrizzle" && id !== "cherry")
        .flatMap((id) => layouts[id].map((piece, i) => ({ ...piece, key: `${id}-${i}` })))
        .map((p, i) => (
          <span
            key={p.key}
            className={[
              "absolute rounded-sm transition-all duration-400 ease-out",
              animate ? "opacity-100" : "opacity-0",
            ].join(" ")}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              borderRadius: p.size <= 5 ? "9999px" : "3px",
              transform: `translateY(${animate ? 0 : -8}px) rotate(${p.rotate}deg)`,
              transitionDelay: `${650 + i * 60}ms`,
            }}
          />
        ))}
    </div>
  );
}
