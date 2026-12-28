"use client";

import { useState } from "react";

const num = (s: string) => {
  const n = parseFloat(s.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : null;
};
const fmt = (n: number) => n.toLocaleString("en-US", { maximumSignificantDigits: 4 });

export default function Calculator() {
  const [mass, setMass] = useState("10");
  const [volume, setVolume] = useState("2");
  const [target, setTarget] = useState("1");
  const m = num(mass);
  const v = num(volume);
  const t = num(target);
  const conc = m && v ? m / v : null;
  const draw = conc && t ? t / conc : null;
  const tooMuch = Boolean(m && t && t > m);

  return (
    <div className="grid overflow-hidden rounded-card border border-line md:grid-cols-2">
      <div className="space-y-5 p-5 sm:p-8">
        <Field id="calc-mass" label="Peptide in the vial" unit="mg" value={mass} onChange={setMass} />
        <Field id="calc-volume" label="Solvent added" unit="mL" value={volume} onChange={setVolume} />
        <Field id="calc-target" label="Amount needed per sample" unit="mg" value={target} onChange={setTarget} />
      </div>
      <div className="on-navy flex flex-col justify-center gap-7 bg-navy p-5 text-white sm:p-8" aria-live="polite">
        <Result label="Concentration" value={conc ? `${fmt(conc)} mg/mL` : null} />
        <Result
          label="Volume per sample"
          value={draw && !tooMuch ? `${fmt(draw)} mL` : null}
          note={tooMuch ? "That is more than the vial holds." : draw ? `${fmt(draw * 1000)} µL` : undefined}
        />
        <Result label="Samples per vial" value={m && t && !tooMuch ? String(Math.floor(m / t + 1e-9)) : null} />
      </div>
    </div>
  );
}

function Field({ id, label, unit, value, onChange }: { id: string; label: string; unit: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">{label}</label>
      <div className="relative">
        <input id={id} inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} className="input pr-14" />
        <span className="absolute right-4 top-3 text-ink-soft">{unit}</span>
      </div>
    </div>
  );
}

function Result({ label, value, note }: { label: string; value: string | null; note?: string }) {
  return (
    <div>
      <p className="text-[#c5cddd]">{label}</p>
      <p className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{value ?? "–"}</p>
      {note && <p className="mt-1 text-[#c5cddd]">{note}</p>}
    </div>
  );
}
