"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function PageContent({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    const content = main.current;
    if (!content || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!motion.matches || target.matches(":target, :focus-within")) continue;

        target.animate(
          [
            { opacity: 0.4, transform: "translateY(10px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 460, easing: "cubic-bezier(.22, 1, .36, 1)" },
        );
      }
    });

    // Reveal the project headings separately so the cards never animate twice.
    const sections = content.querySelectorAll(
      ":scope > section:not(#projects), #projects > .section-heading, .other-projects > h2",
    );
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(section);
      }
    });

    // A small preview can already be visible at the bottom of the first screen.
    const preview = Math.min(160, window.innerHeight * 0.2);
    const cards = content.querySelectorAll<HTMLElement>("#projects article");
    const cardObserver = new IntersectionObserver((entries) => {
      let delay = 0;
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) continue;
        cardObserver.unobserve(target);
        target.removeAttribute("data-pending");
        // A fast scroll can leave the previous card just above the viewport.
        if (boundingClientRect.top < 0 || !motion.matches || target.matches(":focus-within")) continue;

        target.animate(
          [
            { opacity: 0.5, translate: "0 10px" },
            { opacity: 1, translate: "0 0" },
          ],
          { duration: 440, delay, fill: "backwards", easing: "cubic-bezier(.22, 1, .36, 1)" },
        );
        delay += 90;
      }
    }, { rootMargin: `0px 0px -${preview}px` });

    cards.forEach((card) => {
      if (card.getBoundingClientRect().top >= window.innerHeight - preview) {
        card.setAttribute("data-pending", "");
        cardObserver.observe(card);
      }
    });

    return () => {
      observer.disconnect();
      cardObserver.disconnect();
      cards.forEach((card) => card.removeAttribute("data-pending"));
    };
  }, []);

  return (
    <main ref={main} id="main-content" className="page-content" tabIndex={-1}>
      {children}
    </main>
  );
}
