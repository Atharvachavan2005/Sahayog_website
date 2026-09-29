"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import { MotionConfig } from "motion/react";

export const HEADER_OFFSET = -110;

/** Resets scroll on navigation, or lands on the #section in the URL. */
function RouteScroll() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const hash = window.location.hash;
    if (!hash) {
      lenis.scrollTo(0, { immediate: true, force: true });
      return;
    }
    // Wait a frame so the new page has laid out before jumping to the section.
    const id = requestAnimationFrame(() => {
      const target = document.querySelector<HTMLElement>(decodeURIComponent(hash));
      if (target) lenis.scrollTo(target, { offset: HEADER_OFFSET, immediate: true, force: true });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, lenis]);

  return null;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        anchors: { offset: HEADER_OFFSET },
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
      }}
    >
      <RouteScroll />
      {children}
    </ReactLenis>
    </MotionConfig>
  );
}
