"use client";

import { useMemo, useState } from "react";
import { flavors, MAX_FLAVORS } from "@/lib/flavors";
import { toppings, MAX_TOPPINGS, type ToppingId } from "@/lib/toppings";
import FlavorCard from "./FlavorCard";
import VesselToggle, { type Vessel } from "./VesselToggle";
import ToppingCard from "./ToppingCard";
import ToppingLayer from "./ToppingLayer";

type Phase = "idle" | "pulling" | "dispensing" | "served";

const steps = [
  { id: "flavors", label: "Flavors" },
  { id: "vessel", label: "Vessel" },
  { id: "toppings", label: "Toppings" },
] as const;

export default function IceCreamMachine() {
  const [selectedFlavors, setSelectedFlavors] = useState<string[]>([]);
  const [selectedToppings, setSelectedToppings] = useState<ToppingId[]>([]);
  const [vessel, setVessel] = useState<Vessel>("cone");
  const [phase, setPhase] = useState<Phase>("idle");
  const [shake, setShake] = useState(false);

  const chosenFlavors = useMemo(
    () => flavors.filter((f) => selectedFlavors.includes(f.id)),
    [selectedFlavors]
  );
  const chosenToppings = useMemo(
    () => toppings.filter((t) => selectedToppings.includes(t.id)),
    [selectedToppings]
  );

  const swirlGradient =
    chosenFlavors.length === 0
      ? "linear-gradient(160deg, #F3E4C2, #EAD9B8)"
      : chosenFlavors.length === 1
      ? `linear-gradient(160deg, ${chosenFlavors[0].color}, ${chosenFlavors[0].color})`
      : `linear-gradient(135deg, ${chosenFlavors.map((f) => f.color).join(", ")})`;

  const stepStatus = {
    flavors: selectedFlavors.length > 0,
    vessel: true,
    toppings: selectedToppings.length > 0,
  };

  function toggleFlavor(id: string) {
    if (phase !== "idle") return;
    setSelectedFlavors((prev) => {
      if (prev.includes(id)) return prev.filter((f) => f !== id);
      if (prev.length >= MAX_FLAVORS) return prev;
      return [...prev, id];
    });
  }

  function toggleTopping(id: ToppingId) {
    if (phase !== "idle") return;
    setSelectedToppings((prev) => {
      if (prev.includes(id)) return prev.filter((t) => t !== id);
      if (prev.length >= MAX_TOPPINGS) return prev;
      return [...prev, id];
    });
  }

  function pullLever() {
    if (phase !== "idle") return;
    if (selectedFlavors.length === 0) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    setPhase("pulling");
    setTimeout(() => setPhase("dispensing"), 260);
    setTimeout(() => setPhase("served"), 1300);
  }

  function serveAnother() {
    setPhase("idle");
  }

  function startOver() {
    setPhase("idle");
    setSelectedFlavors([]);
    setSelectedToppings([]);
  }

  const isLocked = phase !== "idle";
  const orderSummary = [
    chosenFlavors.map((f) => f.name).join(" + ") || null,
    vessel === "cone" ? "waffle cone" : "cup",
    chosenToppings.length ? chosenToppings.map((t) => t.name).join(", ") : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="space-y-6">
      {/* Step tracker */}
      <ol className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        {steps.map((s, i) => (
          <li key={s.id} className="flex items-center gap-2">
            <span
              className={[
                "flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                stepStatus[s.id]
                  ? "bg-steel-800 text-cream"
                  : "border-2 border-steel-300 text-steel-400",
              ].join(" ")}
              aria-hidden="true"
            >
              {stepStatus[s.id] ? "✓" : i + 1}
            </span>
            <span className={stepStatus[s.id] ? "font-medium text-steel-800" : "text-steel-500"}>
              {s.label}
            </span>
          </li>
        ))}
      </ol>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div className="space-y-7">
          <div>
            <div className="mb-2 flex items-baseline justify-between">
              <h3 className="font-display text-lg font-semibold text-steel-800">
                1. Pick up to {MAX_FLAVORS} flavors
              </h3>
              <span className="text-xs font-medium text-steel-500">
                {selectedFlavors.length}/{MAX_FLAVORS}
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {flavors.map((f) => (
                <FlavorCard
                  key={f.id}
                  flavor={f}
                  selected={selectedFlavors.includes(f.id)}
                  disabled={isLocked || selectedFlavors.length >= MAX_FLAVORS}
                  onToggle={toggleFlavor}
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-display text-lg font-semibold text-steel-800">
              2. Choose your vessel
            </h3>
            <VesselToggle vessel={vessel} onChange={setVessel} disabled={isLocked} />
          </div>

          <div>
            <div className="mb-2 flex items-baseline justify-between">
              <h3 className="font-display text-lg font-semibold text-steel-800">
                3. Add toppings <span className="font-normal text-steel-500">(optional)</span>
              </h3>
              <span className="text-xs font-medium text-steel-500">
                {selectedToppings.length}/{MAX_TOPPINGS}
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {toppings.map((t) => (
                <ToppingCard
                  key={t.id}
                  topping={t}
                  selected={selectedToppings.includes(t.id)}
                  disabled={isLocked || selectedToppings.length >= MAX_TOPPINGS}
                  onToggle={toggleTopping}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border-2 border-steel-700 bg-gradient-to-b from-steel-500 to-steel-700 p-6 shadow-steel">
          <div className="mb-4 text-center">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-steel-100">
              4. Pull the handle
            </span>
          </div>

          <div className="flex items-end justify-center gap-4">
            <div className="relative flex w-40 flex-col items-center">
              <div className="h-20 w-32 rounded-t-3xl border-2 border-steel-800 bg-gradient-to-b from-steel-100 to-steel-300 shadow-inner" />
              <div className="h-16 w-24 rounded-b-xl border-2 border-t-0 border-steel-800 bg-gradient-to-b from-steel-200 to-steel-400" />
              <div
                className={[
                  "-mt-1 h-5 w-8 rounded-b-md border-2 border-t-0 border-steel-800 bg-steel-300",
                  phase === "dispensing" ? "animate-pulse-soft" : "",
                ].join(" ")}
              />
            </div>

            <button
              type="button"
              onClick={pullLever}
              aria-label="Pull the machine handle to dispense your ice cream"
              disabled={isLocked}
              className={[
                "group relative -mb-2 flex h-24 w-10 flex-col items-center justify-start focus:outline-none",
                shake ? "animate-wobble" : "",
              ].join(" ")}
            >
              <span className="h-14 w-2 rounded-full bg-steel-800" aria-hidden="true" />
              <span
                className={[
                  "-mt-1 h-8 w-8 rounded-full border-2 border-cherry bg-cherry shadow-button transition-transform duration-200",
                  phase !== "idle" ? "translate-y-6 scale-95" : "group-hover:-translate-y-1",
                ].join(" ")}
                aria-hidden="true"
              />
            </button>
          </div>

          {!isLocked && (
            <p
              className="mt-4 min-h-[2.5rem] text-center text-xs text-steel-100/90"
              aria-live="polite"
            >
              {selectedFlavors.length === 0
                ? "Pick a flavor to get started."
                : `Ready to serve: ${orderSummary}.`}
            </p>
          )}

          <div className="mt-3 flex min-h-[210px] items-end justify-center rounded-2xl border-2 border-dashed border-steel-300/60 bg-steel-600/30 pb-3">
            {phase === "idle" && selectedFlavors.length === 0 && (
              <p className="mb-8 text-center text-xs text-steel-100/80">
                Your {vessel === "cone" ? "cone" : "cup"} is waiting.
              </p>
            )}

            {(phase !== "idle" || selectedFlavors.length > 0) && (
              <div className="flex flex-col items-center">
                <div
                  className={[
                    "relative h-20 w-20 origin-top",
                    phase === "dispensing" || phase === "served"
                      ? "animate-drip"
                      : "scale-y-0 opacity-0",
                  ].join(" ")}
                  style={{
                    background: swirlGradient,
                    clipPath:
                      "polygon(50% 0%, 85% 30%, 70% 60%, 90% 100%, 10% 100%, 30% 60%, 15% 30%)",
                  }}
                >
                  <ToppingLayer selected={selectedToppings} animate={phase === "served"} />
                </div>
                {vessel === "cone" ? (
                  <div
                    className="h-16 w-14 border-2 border-t-0 border-steel-800"
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                      background:
                        "repeating-linear-gradient(45deg, #D3A24C, #D3A24C 6px, #C08F3B 6px, #C08F3B 12px)",
                    }}
                  />
                ) : (
                  <div
                    className="h-14 w-16 rounded-b-xl border-2 border-t-0 border-steel-800"
                    style={{ background: "#EDEBE3" }}
                  />
                )}
              </div>
            )}
          </div>

          {phase === "served" && (
            <div className="mt-4 text-center">
              <p className="font-display text-sm font-semibold text-cream">
                {orderSummary}
              </p>
              <div className="mt-3 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={serveAnother}
                  className="rounded-full border-2 border-cream/60 px-4 py-1.5 text-xs font-semibold text-cream transition-colors hover:bg-cream/10"
                >
                  Serve another
                </button>
                <button
                  type="button"
                  onClick={startOver}
                  className="rounded-full px-4 py-1.5 text-xs font-semibold text-steel-200 underline-offset-2 transition-colors hover:text-cream hover:underline"
                >
                  Start over
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
