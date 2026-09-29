"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChatCircleTextIcon, PaperPlaneRightIcon, XIcon } from "@phosphor-icons/react";
import { getUi } from "@/i18n/ui";
import { useLang } from "@/i18n/useLang";
import { chipQuery, reply, welcome, type Reply } from "./engine";

type Msg = { id: number; from: "bot" | "user"; html?: string; text?: string };

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Chatbot() {
  const router = useRouter();
  const lang = useLang();
  const ui = getUi(lang).chat;
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [chips, setChips] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const nextId = useRef(0);

  const push = (m: Omit<Msg, "id">) => setMsgs((list) => [...list, { ...m, id: nextId.current++ }]);

  const botSay = (r: Reply) => {
    setTyping(true);
    setChips([]);
    window.setTimeout(() => {
      setTyping(false);
      push({ from: "bot", html: r.html });
      setChips(r.chips ?? []);
    }, 520);
  };

  const ask = (label: string, query = label) => {
    push({ from: "user", text: label });
    botSay(reply(query, lang));
  };

  // Start a fresh conversation when the visitor switches language.
  const [prevLang, setPrevLang] = useState(lang);
  if (lang !== prevLang) {
    setPrevLang(lang);
    setMsgs([]);
    setChips([]);
    setOpen(false);
  }

  const openChat = () => {
    setOpen(true);
    if (msgs.length === 0) botSay(welcome(lang)); // greet on first open
  };

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 350);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, chips]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        fabRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const v = input.trim();
    if (!v) return;
    setInput("");
    ask(v);
  };

  // Route internal links inside answers through the Next.js router.
  const onBodyClick = (e: MouseEvent<HTMLDivElement>) => {
    const a = (e.target as HTMLElement).closest("a");
    const href = a?.getAttribute("href");
    if (a && href?.startsWith("/")) {
      e.preventDefault();
      router.push(href);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            ref={fabRef}
            type="button"
            onClick={openChat}
            aria-controls="chat"
            aria-expanded={open}
            initial={{ y: 120 }}
            animate={{ y: 0, transition: { duration: 0.8, ease: EASE, delay: 1.2 } }}
            exit={{ y: 120, transition: { duration: 0.35 } }}
            className="fixed bottom-4 right-4 z-[150] inline-flex [html[data-menu=open]_&]:hidden h-[60px] items-center gap-3 rounded-full bg-ink pl-2 pr-2 text-[15px] font-bold text-white shadow-[0_18px_40px_-12px_rgb(16_19_58/0.6)] transition-colors hover:bg-ink-2 sm:bottom-[22px] sm:right-[22px] sm:pr-[22px]"
          >
            <span className="relative grid size-11 place-items-center rounded-full bg-crimson">
              <ChatCircleTextIcon size={22} weight="fill" />
              <span className="absolute right-px top-px size-[11px] rounded-full border-2 border-ink bg-[#3fd07f]" />
            </span>
            <span className="hidden sm:inline">{ui.open}</span>
            <span className="sr-only sm:hidden">{ui.openSr}</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.section
            id="chat"
            role="dialog"
            aria-label={ui.title}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed bottom-4 right-4 z-[160] flex h-[min(640px,calc(100dvh-32px))] w-[min(410px,calc(100vw-32px))] flex-col overflow-hidden rounded-3xl bg-paper shadow-[0_40px_100px_-24px_rgb(12_14_44/0.55),0_0_0_1px_var(--color-line)] sm:bottom-[22px] sm:right-[22px]"
          >
            <header className="flex items-center gap-3 bg-ink py-4 pl-[18px] pr-4 text-white">
              <Image src="/img/logo.png" alt="" width={42} height={42} className="size-[42px] rounded-full bg-white" />
              <div className="grid flex-1 leading-tight">
                <b className="text-[15.5px]">{ui.title}</b>
                <span className="inline-flex items-center gap-1.5 text-[12.5px] text-on-dark-muted before:size-[7px] before:rounded-full before:bg-[#3fd07f]">
                  {ui.subtitle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  fabRef.current?.focus();
                }}
                aria-label={ui.close}
                className="grid size-[38px] place-items-center rounded-full transition-colors hover:bg-white/12"
              >
                <XIcon size={18} />
              </button>
            </header>

            <div
              ref={bodyRef}
              data-lenis-prevent
              aria-live="polite"
              onClick={onBodyClick}
              className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain bg-cream px-4 pb-2 pt-5"
            >
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className={
                    m.from === "user"
                      ? "max-w-[88%] self-end rounded-[18px] rounded-br-md bg-ink px-[15px] py-3 text-[14.5px] leading-[1.55] text-white"
                      : "chat-rich max-w-[88%] self-start rounded-[18px] rounded-bl-md bg-paper px-[15px] py-3 text-[14.5px] leading-[1.55] shadow-[0_0_0_1px_var(--color-line)]"
                  }
                  {...(m.html ? { dangerouslySetInnerHTML: { __html: m.html } } : { children: m.text })}
                />
              ))}

              {typing && (
                <div className="inline-flex gap-1 self-start rounded-[18px] rounded-bl-md bg-paper px-[18px] py-4 shadow-[0_0_0_1px_var(--color-line)]" aria-label={ui.typing}>
                  {[0, 1, 2].map((i) => (
                    <motion.i
                      key={i}
                      className="block size-[7px] rounded-full bg-muted"
                      animate={{ opacity: [0.35, 1, 0.35], y: [0, -3, 0] }}
                      transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              )}

              {chips.length > 0 && (
                <motion.div
                  className="flex flex-wrap gap-2 pb-2 pt-1"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  {chips.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => ask(c, chipQuery(c))}
                      className="rounded-full bg-paper px-3.5 py-2 text-[13.5px] font-semibold text-ink shadow-[inset_0_0_0_1.5px_var(--color-line-strong)] transition-colors hover:bg-ink hover:text-white hover:shadow-none"
                    >
                      {c}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            <form onSubmit={onSubmit} className="flex gap-2 border-t border-line bg-paper p-3" autoComplete="off">
              <label htmlFor="chat-input" className="sr-only">
                {ui.inputLabel}
              </label>
              <input
                ref={inputRef}
                id="chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={200}
                placeholder={ui.placeholder}
                className="h-12 min-w-0 flex-1 rounded-full border-[1.5px] border-line-strong bg-cream px-4 text-[15px] focus:border-ink focus:outline-none"
              />
              <button
                type="submit"
                aria-label={ui.send}
                className="grid size-12 shrink-0 place-items-center rounded-full bg-crimson text-white transition-colors hover:bg-crimson-dk"
              >
                <PaperPlaneRightIcon size={18} weight="fill" />
              </button>
            </form>
            <p className="bg-paper px-3 pb-2.5 text-center text-[11.5px] text-muted">
              {ui.disclaimer}
            </p>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
