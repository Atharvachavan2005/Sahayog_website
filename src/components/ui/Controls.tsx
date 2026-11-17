"use client";

import * as Slider from "@radix-ui/react-slider";
import { cn, rupees } from "@/lib/utils";

/* ---------------- Select ---------------- */
type Option = { value: string; label: string };

/** Native select: opens the phone's own picker, which everyone already knows. */
export function SelectField({
  id,
  value,
  onChange,
  options,
  label,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  label: string;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="field-input field-select">
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ---------------- Slider ---------------- */
export function RangeSlider({
  value,
  onChange,
  min,
  max,
  step,
  label,
}: {
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  label: string;
}) {
  return (
    <Slider.Root
      className="relative flex h-8 w-full touch-none select-none items-center"
      value={[Math.min(Math.max(value, min), max)]}
      min={min}
      max={max}
      step={step}
      onValueChange={([v]) => onChange(v)}
    >
      <Slider.Track className="relative h-2 grow overflow-hidden rounded-full bg-sand">
        <Slider.Range className="absolute h-full rounded-full bg-crimson" />
      </Slider.Track>
      <Slider.Thumb
        aria-label={label}
        className="block size-8 rounded-full border-[3px] border-crimson bg-white shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-crimson/25"
      />
    </Slider.Root>
  );
}

/* ---------------- Segmented choice ---------------- */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  label: string;
}) {
  return (
    <div className="grid gap-2">
      <span className="field-label">{label}</span>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((o) => {
          const checked = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => onChange(o.value)}
              className={cn(
                "min-h-12 rounded-[10px] border-2 px-5 text-[16px] font-bold transition-colors",
                checked ? "border-indigo bg-indigo text-white" : "border-line-strong text-ink hover:border-indigo"
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Number input with ₹ / % / months affix ---------------- */
export function NumberField({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 1,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
}) {
  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <label htmlFor={id} className="field-label">
          {label}
        </label>
        {prefix === "₹" && <span className="tnum text-[16px] font-bold text-indigo">{rupees(value)}</span>}
      </div>
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-bold text-muted">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
          className={cn("field-input tnum", prefix && "pl-9", suffix && "pr-20")}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[16px] font-semibold text-muted">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}
