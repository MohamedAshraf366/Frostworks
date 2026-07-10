"use client";

export type Vessel = "cone" | "cup";

type Props = {
  vessel: Vessel;
  onChange: (v: Vessel) => void;
  disabled: boolean;
};

const options: { id: Vessel; label: string; hint: string }[] = [
  { id: "cone", label: "Waffle cone", hint: "Crisp, hand-rolled" },
  { id: "cup", label: "Cup", hint: "For the drip-averse" },
];

export default function VesselToggle({ vessel, onChange, disabled }: Props) {
  return (
    <div className="flex gap-3">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          disabled={disabled}
          onClick={() => onChange(opt.id)}
          aria-pressed={vessel === opt.id}
          className={[
            "flex-1 rounded-2xl border-2 px-4 py-3 text-left transition-all",
            vessel === opt.id
              ? "border-steel-700 bg-steel-800 text-cream shadow-button"
              : "border-steel-200 bg-white/70 text-steel-800 hover:border-steel-400",
            disabled ? "opacity-50 cursor-not-allowed" : "",
          ].join(" ")}
        >
          <span className="block font-display text-sm font-semibold">{opt.label}</span>
          <span
            className={
              vessel === opt.id ? "text-xs text-steel-200" : "text-xs text-steel-500"
            }
          >
            {opt.hint}
          </span>
        </button>
      ))}
    </div>
  );
}
