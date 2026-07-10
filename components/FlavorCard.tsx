"use client";

import type { Flavor } from "@/lib/flavors";

type Props = {
  flavor: Flavor;
  selected: boolean;
  disabled: boolean;
  onToggle: (id: string) => void;
};

export default function FlavorCard({ flavor, selected, disabled, onToggle }: Props) {
  return (
    <button
      type="button"
      onClick={() => onToggle(flavor.id)}
      disabled={disabled && !selected}
      aria-pressed={selected}
      className={[
        "group relative flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition-all",
        selected
          ? "border-steel-700 bg-steel-800 shadow-button translate-y-0"
          : "border-steel-200 bg-white/70 hover:border-steel-400 hover:-translate-y-0.5",
        disabled && !selected ? "opacity-40 cursor-not-allowed hover:translate-y-0" : "",
      ].join(" ")}
    >
      <span
        className="h-9 w-9 shrink-0 rounded-full border-2 border-white shadow-inner"
        style={{ backgroundColor: flavor.color }}
        aria-hidden="true"
      />
      <span className="flex flex-col">
        <span
          className={[
            "font-display text-sm font-semibold",
            selected ? "text-cream" : "text-steel-800",
          ].join(" ")}
        >
          {flavor.name}
        </span>
        <span
          className={[
            "text-xs",
            selected ? "text-steel-200" : "text-steel-500",
          ].join(" ")}
        >
          {flavor.tagline}
        </span>
      </span>
      {selected && (
        <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-cherry text-xs font-bold text-cream shadow-button">
          ✓
        </span>
      )}
    </button>
  );
}
