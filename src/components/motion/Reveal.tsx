"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type HTMLMotionProps,
} from "motion/react";
import { inr } from "@/lib/utils";

export const EASE = [0.16, 1, 0.3, 1] as const;
const VIEWPORT = { once: true, margin: "0px 0px -8% 0px" } as const;

type RevealProps = HTMLMotionProps<"div"> & { delay?: number; y?: number; x?: number };

/** Fades and lifts its children into view once, as the user scrolls to them. */
export function Reveal({ delay = 0, y = 34, x = 0, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Same as Reveal, but plays on load — for content above the fold. */
export function FadeUp({ delay = 0, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** One masked line of a headline that slides up into place. */
export function Line({ delay = 0, children }: { delay?: number; children: ReactNode }) {
  return (
    <span className="line-mask">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.2, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** A photo that un-crops and settles as it enters the viewport. */
export function ImageReveal({
  className,
  radius = 28,
  children,
}: {
  className?: string;
  radius?: number;
  children: ReactNode;
}) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: `inset(12% 12% 12% 12% round ${radius}px)` }}
      whileInView={{ clipPath: `inset(0% 0% 0% 0% round ${radius}px)` }}
      viewport={VIEWPORT}
      transition={{ duration: 1.4, ease: EASE }}
    >
      <motion.div
        className="relative h-full w-full"
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.8, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Moves its content a little slower than the page for a sense of depth. */
export function Parallax({
  speed = 0.1,
  className,
  children,
}: {
  speed?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 100}%`, `${speed * 100}%`]);
  return (
    <div ref={ref} className={className}>
      <motion.div className="relative h-full w-full" style={{ y: reduce ? 0 : y }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Counts up to a number the first time it scrolls into view. */
export function Counter({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
    if (reduce) {
      el.textContent = inr(to, decimals);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el.textContent = inr(v, decimals)),
    });
    return () => controls.stop();
  }, [inView, reduce, to, decimals]);

  return (
    <span ref={ref} className="tnum">
      {inr(0, decimals)}
    </span>
  );
}
