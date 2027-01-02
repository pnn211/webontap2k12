"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

// Register plugins once on the client side
gsap.registerPlugin(useGSAP, ScrollTrigger, Flip);

export const DURATION = {
  fast: 0.22,
  base: 0.42,
  slow: 0.65,
  hero: 0.8,
} as const;

export const EASE = {
  enter: "power3.out",
  move: "power2.inOut",
  pop: "back.out(1.4)",
  float: "sine.inOut",
} as const;

export { gsap, useGSAP, ScrollTrigger, Flip };
