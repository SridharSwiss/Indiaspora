"use client";

import React, { useEffect, useRef, CSSProperties, ReactNode } from "react";

type Direction = "left" | "right" | "up" | "none";

interface Props {
  children: ReactNode;
  from?: Direction;
  delay?: number;       // ms
  duration?: number;    // ms
  distance?: number;    // px
  className?: string;
  style?: CSSProperties;
  as?: keyof React.JSX.IntrinsicElements;
  threshold?: number;   // 0–1
}

const TRANSLATE: Record<Direction, string> = {
  left:  "translateX(-40px)",
  right: "translateX(40px)",
  up:    "translateY(24px)",
  none:  "none",
};

export default function AnimateIn({
  children,
  from = "up",
  delay = 0,
  duration = 2500,
  distance,
  className,
  style,
  as: Tag = "div",
  threshold = 0.15,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  const translate = distance
    ? from === "left"  ? `translateX(-${distance}px)`
    : from === "right" ? `translateX(${distance}px)`
    : from === "up"    ? `translateY(${distance}px)`
    : "none"
    : TRANSLATE[from];

  // Content is always visible at rest: we never set opacity:0 and wait for an
  // observer (that left blank blocks for crawlers, screenshots and fast scrollers).
  // When an element scrolls into view we play a short, one-off entrance from a
  // partially visible state. Reduced-motion users and elements already on screen
  // at mount get no animation at all.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (!("IntersectionObserver" in window) || typeof el.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) return; // already visible / above the fold

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.animate(
          [
            { opacity: 0.35, transform: translate },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: Math.min(duration, 700),
            delay: Math.min(delay, 300),
            easing: "cubic-bezier(0.16,1,0.3,1)",
            fill: "backwards",
          }
        );
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, duration, translate, threshold]);

  const El = Tag as React.ElementType;
  return <El ref={ref} className={className} style={style}>{children}</El>;
}
