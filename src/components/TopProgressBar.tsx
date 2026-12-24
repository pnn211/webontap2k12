"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function TopProgressBar() {
  const pathname = usePathname();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setTick((t) => t + 1);
  }, [pathname]);

  if (tick === 0) return null;

  return (
    <div
      key={tick}
      aria-hidden="true"
      className="animate-top-bar pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] bg-gradient-to-r from-red-800 via-amber-400 to-red-600 shadow-[0_0_8px_rgba(245,197,66,0.6)]"
    />
  );
}
