"use client";

import { useState, type FormEvent } from "react";
import { CheckCircleIcon, PaperPlaneRightIcon } from "@phosphor-icons/react";
import { getSite } from "@/data/site";
import { getUi } from "@/i18n/ui";
import { useLang } from "@/i18n/useLang";
import { fmtPhone, telHref } from "@/lib/utils";

/**
 * There is no server behind this static site, so the form composes an email
 * in the visitor's mail app, addressed to the society.
 */
export default function ContactForm() {
  const lang = useLang();
  const f = getUi(lang).form;
  const site = getSite(lang);
  const phone = site.branches[0].phones[0];
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const subject = `Website enquiry — ${v("topic") || "General"}`;
    const body = [
      `Name: ${v("name")}`,
      `Phone: ${v("phone")}`,
      `Preferred branch: ${v("branch") || "Any"}`,
      `Topic: ${v("topic")}`,
      "",
      v("message"),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="card grid gap-5 p-[clamp(20px,4vw,40px)] shadow-[var(--shadow-soft)]"
    >
      <div>
        <h3 className="text-[1.5rem] font-extrabold text-ink">{f.title}</h3>
        <p className="mt-1 text-[16px] text-muted">{f.sub}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={f.name} htmlFor="f-name">
          <input id="f-name" name="name" required autoComplete="name" className="field-input" />
        </Field>
        <Field label={f.phone} htmlFor="f-phone">
          <input id="f-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" className="field-input" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={f.topic} htmlFor="f-topic">
          <select id="f-topic" name="topic" className="field-input field-select">
            {f.topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label={f.branch} htmlFor="f-branch">
          <select id="f-branch" name="branch" className="field-input field-select">
            <option value="">{f.anyBranch}</option>
            {site.branches.map((b) => (
              <option key={b.id}>{b.name}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label={f.message} htmlFor="f-message">
        <textarea id="f-message" name="message" required className="field-input" placeholder={f.placeholder} />
      </Field>
      <button type="submit" className="btn w-full sm:w-fit">
        {f.send} <PaperPlaneRightIcon size={20} weight="fill" />
      </button>
      {sent && (
        <p role="status" className="flex items-start gap-3 rounded-[10px] bg-[#1d8a4a]/10 px-4 py-3 text-[16px] text-ink">
          <CheckCircleIcon size={24} weight="fill" className="mt-0.5 shrink-0 text-[#1d8a4a]" />
          <span>
            {f.sent}{" "}
            <a href={telHref(phone)} className="tnum font-bold text-indigo underline">
              {fmtPhone(phone)}
            </a>
          </span>
        </p>
      )}
    </form>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={htmlFor} className="field-label">
        {label}
      </label>
      {children}
    </div>
  );
}
