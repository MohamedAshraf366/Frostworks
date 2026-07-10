"use client";

import type { Topping } from "@/lib/toppings";

type Props = {
  topping: Topping;
  selected: boolean;
  disabled: boolean;
  onToggle: (id: Topping["id"]) => void;
};

export default function ToppingCard({ topping, selected, disabled, onToggle }: Props) {
  return (
    <button
      type="button"
      onClick={() => onToggle(topping.id)}
      disabled={disabled && !selected}
      aria-pressed={selected}
      className={[
        "flex items-center gap-2.5 rounded-full border-2 py-2 pl-2.5 pr-4 text-left transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cherry",
        selected
          ? "border-steel-700 bg-steel-800 shadow-button"
          : "border-steel-200 bg-white/70 hover:border-steel-400 hover:-translate-y-0.5",
        disabled && !selected ? "opacity-40 cursor-not-allowed hover:translate-y-0" : "",
      ].join(" ")}
    >
      <span
        className="h-6 w-6 shrink-0 rounded-full border-2 border-white shadow-inner"
        style={{ background: topping.swatch }}
        aria-hidden="true"
      />
      <span className="flex flex-col">
        <span
          className={[
            "font-display text-xs font-semibold leading-tight",
            selected ? "text-cream" : "text-steel-800",
          ].join(" ")}
        >
          {topping.name}
        </span>
        <span className={selected ? "text-[11px] text-steel-200" : "text-[11px] text-steel-500"}>
          {topping.hint}
        </span>
      </span>
    </button>
  );
}
