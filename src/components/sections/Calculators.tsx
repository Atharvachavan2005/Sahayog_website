"use client";

import { useMemo, useState } from "react";
import { getSite } from "@/data/site";
import { getUi } from "@/i18n/ui";
import { useLang } from "@/i18n/useLang";
import { rupees } from "@/lib/utils";
import { NumberField, RangeSlider, Segmented, SelectField } from "@/components/ui/Controls";

type Row = { label: string; value: string };

function ResultPanel({
  bigLabel,
  big,
  rows,
  principal,
  interest,
  note,
  legend,
}: {
  bigLabel: string;
  big: number;
  rows: Row[];
  principal: number;
  interest: number;
  note: string;
  legend: [string, string];
}) {
  const total = principal + interest || 1;
  return (
    <div className="grid content-between gap-6 bg-indigo p-[clamp(24px,4vw,44px)] text-white">
      <div className="grid gap-1">
        <span className="text-[17px] font-bold text-gold">{bigLabel}</span>
        <output aria-live="polite" className="tnum break-words text-[clamp(2.2rem,4.4vw,3.2rem)] font-extrabold leading-tight">
          {rupees(big)}
        </output>
      </div>
      <div>
        <dl className="grid">
          {rows.map((r) => (
            <div key={r.label} className="tnum flex justify-between gap-4 border-b border-line-dark py-3 text-[17px]">
              <dt className="text-on-dark-muted">{r.label}</dt>
              <dd className="text-right font-bold">{r.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
          <i className="block h-full bg-white transition-[width] duration-300" style={{ width: `${(principal / total) * 100}%` }} />
          <i className="block h-full bg-gold transition-[width] duration-300" style={{ width: `${(interest / total) * 100}%` }} />
        </div>
        <div className="mt-3 flex gap-5 text-[15px] text-on-dark-muted">
          <span className="inline-flex items-center gap-2 before:size-3 before:rounded-[3px] before:bg-white">{legend[0]}</span>
          <span className="inline-flex items-center gap-2 before:size-3 before:rounded-[3px] before:bg-gold">{legend[1]}</span>
        </div>
      </div>
      <p className="text-[14.5px] leading-[1.55] text-on-dark-muted">{note}</p>
    </div>
  );
}

/* ------------------------- Deposit calculator ------------------------- */
type Category = "general" | "senior";

export function DepositCalculator() {
  const lang = useLang();
  const ui = getUi(lang).calc;
  const presets = getSite(lang).calcPresets;
  // Opens on an everyday scheme and amount; the ₹5 lakh Vishesh Thev is one pick away.
  const [idx, setIdx] = useState("2");
  const [category, setCategory] = useState<Category>("general");
  const [amount, setAmount] = useState(100000);

  const p = presets[Number(idx)];
  const isRd = p.kind === "rd";
  const min = isRd ? 500 : (p.min ?? 10000);
  const max = isRd ? 100000 : 5000000;

  // Keep the amount sensible when switching between monthly (RD) and lump-sum schemes.
  const onScheme = (v: string) => {
    const next = presets[Number(v)];
    const nextRd = next.kind === "rd";
    setIdx(v);
    setAmount((a) => {
      if (nextRd && a > 100000) return 5000;
      if (!nextRd && a < 10000) return 100000;
      if (next.min && a < next.min) return next.min;
      return a;
    });
  };

  const r = category === "senior" ? p.senior : p.general;
  const n = p.months;

  const result = (() => {
    const P = Math.max(0, amount);
    if (p.kind === "rd") {
      let maturity = 0;
      for (let i = 1; i <= n; i++) maturity += P * Math.pow(1 + r / 400, i / 3);
      return { big: maturity, invested: P * n, interest: maturity - P * n, maturity, label: ui.maturityEst };
    }
    if (p.kind === "mis") {
      const monthly = (P * r) / 1200;
      return { big: monthly, invested: P, interest: monthly * n, maturity: P, label: ui.monthlyPayout };
    }
    if (p.kind === "double") {
      return { big: P * 2, invested: P, interest: P, maturity: P * 2, label: ui.maturity };
    }
    const maturity = P * Math.pow(1 + r / 400, n / 3);
    return { big: maturity, invested: P, interest: maturity - P, maturity, label: ui.maturityEst };
  })();

  return (
    <div className="grid overflow-hidden rounded-[var(--radius-panel)] border border-line bg-paper shadow-[var(--shadow-soft)] lg:grid-cols-[1.15fr_0.85fr]">
      <div className="grid content-start gap-7 p-[clamp(20px,4vw,44px)]">
        <SelectField
          id="calc-scheme"
          label={ui.scheme}
          value={idx}
          onChange={onScheme}
          options={presets.map((x, i) => ({ value: String(i), label: x.label }))}
        />
        <Segmented
          label={ui.category}
          value={category}
          onChange={setCategory}
          options={[
            { value: "general", label: ui.general },
            { value: "senior", label: ui.senior },
          ]}
        />
        <div className="grid gap-3.5">
          <NumberField
            id="calc-amount"
            label={isRd ? ui.instalment : ui.amount}
            prefix="₹"
            step={isRd ? 500 : 5000}
            value={amount}
            onChange={setAmount}
          />
          <RangeSlider label={ui.adjust} value={amount} onChange={setAmount} min={min} max={max} step={isRd ? 500 : 5000} />
          {p.min ? (
            <span className="text-[15px] font-semibold text-crimson">{ui.minimum} {rupees(p.min)}.</span>
          ) : null}
        </div>
      </div>
      <ResultPanel
        bigLabel={result.label}
        big={result.big}
        principal={result.invested}
        interest={result.interest}
        rows={[
          { label: ui.rate, value: p.kind === "double" ? ui.doubles : `${r.toFixed(2)}% ${ui.pa}` },
          { label: ui.tenure, value: `${n} ${ui.months}` },
          { label: ui.invest, value: rupees(result.invested) },
          { label: ui.earned, value: rupees(result.interest) },
          { label: p.kind === "mis" ? ui.principalBack : ui.maturity, value: rupees(result.maturity) },
        ]}
        legend={[ui.principal, ui.interest]}
        note={ui.depositNote}
      />
    </div>
  );
}

/* --------------------------- EMI calculator --------------------------- */
export function EmiCalculator() {
  const ui = getUi(useLang()).calc;
  const [amount, setAmount] = useState(200000);
  const [rate, setRate] = useState(12.96); // Gold loan: 1.08% per month
  const [months, setMonths] = useState(24);

  const { emi, interest } = useMemo(() => {
    const P = Math.max(0, amount);
    const n = Math.max(1, Math.round(months));
    const m = Math.max(0, rate) / 1200;
    const e = m === 0 ? P / n : (P * m * Math.pow(1 + m, n)) / (Math.pow(1 + m, n) - 1);
    return { emi: e, interest: e * n - P };
  }, [amount, rate, months]);

  return (
    <div className="grid overflow-hidden rounded-[var(--radius-panel)] border border-line bg-paper shadow-[var(--shadow-soft)] lg:grid-cols-[1.15fr_0.85fr]">
      <div className="grid content-start gap-7 p-[clamp(20px,4vw,44px)]">
        <div className="grid gap-3.5">
          <NumberField id="emi-amount" label={ui.loanAmount} prefix="₹" step={5000} value={amount} onChange={setAmount} />
          <RangeSlider label={ui.adjustLoan} value={amount} onChange={setAmount} min={10000} max={5000000} step={5000} />
        </div>
        <div className="grid gap-3.5">
          <NumberField id="emi-rate" label={ui.rate} suffix={`% ${ui.pa}`} step={0.01} value={rate} onChange={setRate} />
          <RangeSlider label={ui.adjustRate} value={rate} onChange={setRate} min={1} max={24} step={0.01} />
          <span className="text-[15px] text-muted">
            {ui.goldHint}
          </span>
        </div>
        <div className="grid gap-3.5">
          <NumberField id="emi-months" label={ui.tenure} suffix={ui.months} value={months} onChange={setMonths} />
          <RangeSlider label={ui.adjustTenure} value={months} onChange={setMonths} min={3} max={240} step={1} />
        </div>
      </div>
      <ResultPanel
        bigLabel={ui.emi}
        big={emi}
        principal={amount}
        interest={interest}
        rows={[
          { label: ui.principal, value: rupees(amount) },
          { label: ui.totalInterest, value: rupees(interest) },
          { label: ui.totalPayable, value: rupees(amount + interest) },
        ]}
        legend={[ui.principal, ui.interest]}
        note={ui.emiNote}
      />
    </div>
  );
}
