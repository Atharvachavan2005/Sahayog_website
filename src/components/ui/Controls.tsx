"use client";

import * as Select from "@radix-ui/react-select";
import * as Slider from "@radix-ui/react-slider";
import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

/* ---------------- Select ---------------- */
type Option = { value: string; label: string };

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
    <div className="grid gap-2.5">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <Select.Root value={value} onValueChange={onChange}>
        <Select.Trigger
          id={id}
          className="field-input flex items-center justify-between gap-3 text-left data-[state=open]:border-ink"
        >
          <Select.Value />
          <Select.Icon>
            <CaretDownIcon size={18} weight="bold" />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content
            position="popper"
            sideOffset={8}
            data-lenis-prevent
            className="z-[300] max-h-[min(360px,var(--radix-select-content-available-height))] w-[var(--radix-select-trigger-width)] overflow-hidden rounded-2xl bg-paper p-1.5 shadow-[0_24px_60px_-20px_rgb(16_19_58/0.45),0_0_0_1px_var(--color-line)]"
          >
            <Select.Viewport>
              {options.map((o) => (
                <Select.Item
                  key={o.value}
                  value={o.value}
                  className="relative flex cursor-pointer select-none items-center rounded-xl py-3 pl-10 pr-3 text-[15px] font-semibold text-ink outline-none data-[highlighted]:bg-cream data-[state=checked]:text-crimson"
                >
                  <Select.ItemIndicator className="absolute left-3.5">
                    <CheckIcon size={16} weight="bold" />
                  </Select.ItemIndicator>
                  <Select.ItemText>{o.label}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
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
      className="relative flex h-6 w-full touch-none select-none items-center"
      value={[Math.min(Math.max(value, min), max)]}
      min={min}
      max={max}
      step={step}
      onValueChange={([v]) => onChange(v)}
    >
      <Slider.Track className="relative h-1.5 grow overflow-hidden rounded-full bg-sand">
        <Slider.Range className="absolute h-full rounded-full bg-crimson" />
      </Slider.Track>
      <Slider.Thumb
        aria-label={label}
        className="block size-6 rounded-full border-2 border-crimson bg-white shadow-[0_4px_12px_rgb(212_42_47/0.3)] transition-transform hover:scale-110 focus-visible:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-crimson/20"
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
    <div className="grid gap-2.5">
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
                "rounded-full px-[18px] py-2.5 text-[14px] font-bold transition-all duration-300",
                checked ? "bg-crimson text-white" : "text-muted shadow-[inset_0_0_0_1.5px_var(--color-line-strong)] hover:text-ink"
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
    <div className="grid gap-2.5">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute left-[18px] top-1/2 -translate-y-1/2 font-bold text-muted">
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
          <span className="pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2 text-[14px] font-semibold text-muted">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}
