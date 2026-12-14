"use client";

import type { PointerEvent, ReactNode } from "react";

function trackGlow({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLElement>) {
  if (pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const { left, top } = currentTarget.getBoundingClientRect();
  currentTarget.style.setProperty("--glow-x", `${clientX - left}px`);
  currentTarget.style.setProperty("--glow-y", `${clientY - top}px`);
}

export default function ProjectCardFrame({ children }: { children: ReactNode }) {
  return (
    <article className="project-card" onPointerMove={trackGlow}>
      {children}
    </article>
  );
}
