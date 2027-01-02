"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function TopProgressBar() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);
  const firstRunRef = useRef(true);

  useGSAP(
    () => {
      const el = barRef.current;
      if (!el) return;
      if (firstRunRef.current) {
        firstRunRef.current = false;
        gsap.set(el, { scaleX: 0, autoAlpha: 0 });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline();
        tl.set(el, { scaleX: 0, autoAlpha: 1, transformOrigin: "left center" })
          .to(el, { scaleX: 0.85, duration: 0.26, ease: "power2.out" })
          .to(el, { scaleX: 1, duration: 0.14, ease: "power1.out" })
          .to(el, { autoAlpha: 0, duration: 0.18, ease: "power1.out" });
      });
      return () => mm.revert();
    },
    { dependencies: [pathname] }
  );

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-red-800 via-amber-400 to-red-600 opacity-0 shadow-[0_0_8px_rgba(245,197,66,0.6)]"
    />
  );
}
