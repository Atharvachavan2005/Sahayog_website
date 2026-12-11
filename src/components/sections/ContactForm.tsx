"use client";

import { useState, type FormEvent } from "react";
import { CheckCircleIcon, PaperPlaneRightIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { getSite } from "@/data/site";
import { getUi } from "@/i18n/ui";
import { useLang } from "@/i18n/useLang";
import { fmtPhone, telHref } from "@/lib/utils";

// Web3Forms public key: it can only deliver messages to the society's Gmail, never read mail.
const WEB3FORMS_KEY = "90365853-6b90-4862-b075-bbfc1293c4c3";

/** Sends the enquiry through Web3Forms, which emails it to the society's inbox. */
export default function ContactForm() {
  const lang = useLang();
  const f = getUi(lang).form;
  const site = getSite(lang);
  const phone = site.branches[0].phones[0];
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!data.get("branch")) data.set("branch", "Any branch");
    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", `Website enquiry: ${data.get("topic")} (${data.get("name")})`);
    data.append("from_name", "Sahayog Website");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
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
          <input id="f-phone" name="phone" type="tel" required minLength={10} autoComplete="tel" inputMode="tel" className="field-input" />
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
      {/* Honeypot: hidden from people, bots fill it and Web3Forms drops the message. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={status === "sending"} className="btn w-full disabled:opacity-60 sm:w-fit">
        {status === "sending" ? f.sending : f.send} <PaperPlaneRightIcon size={20} weight="fill" />
      </button>
      {(status === "sent" || status === "failed") && (
        <p
          role="status"
          className={`flex items-start gap-3 rounded-[10px] px-4 py-3 text-[16px] text-ink ${status === "sent" ? "bg-[#1d8a4a]/10" : "bg-crimson/10"}`}
        >
          {status === "sent" ? (
            <CheckCircleIcon size={24} weight="fill" className="mt-0.5 shrink-0 text-[#1d8a4a]" />
          ) : (
            <WarningCircleIcon size={24} weight="fill" className="mt-0.5 shrink-0 text-crimson" />
          )}
          <span>
            {status === "sent" ? f.sent : f.failed}{" "}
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
