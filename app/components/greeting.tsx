"use client";

import type { CSSProperties } from "react";

// The first render starts in CSS, even before hydration. Keep subsequent
// visits to Home static until the browser loads a new document.
let greeted = false;
function initGreeting(heading: HTMLHeadingElement | null) {
  if (!heading || heading.hasAttribute("data-intro")) return;
  heading.dataset.intro = greeted ? "skip" : "play";
  greeted = true;
}

const name = "Keith!";
const beats = [260, 355, 425, 515, 605, 705];

export default function Greeting() {
  return (
    <h1 ref={initGreeting} className="greeting" aria-label={`Hey, I’m ${name}`}>
      <span aria-hidden="true">Hey, I’m</span>{" "}
      <em aria-hidden="true">
        {Array.from(name, (letter, index) => (
          <span
            key={index}
            style={{
              "--beat": `${beats[index]}ms`,
              "--hold": `${(beats[index + 1] ?? beats[index]) - beats[index]}ms`,
            } as CSSProperties}
          >{letter}</span>
        ))}
        <svg viewBox="0 0 150 12" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M2 10 C38 3.9 107 0.1 148 5.7"
            fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"
            pathLength="1" strokeDasharray="1 1"
          />
        </svg>
      </em>
    </h1>
  );
}
