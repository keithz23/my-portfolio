"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import { drawSaigon, height, width, type Scene } from "./saigon-scene";

function animateCity(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  // next-themes sets the class before hydration, including on the first dark frame.
  let target = Number(document.documentElement.classList.contains("dark"));
  const scene: Scene = {
    time: 0,
    night: target,
    ferry: 77,
    direction: 1,
    wake: 0,
    flight: null,
  };

  let visible = true;
  let last = 0;
  let timer: number | undefined;
  let boost = 0;

  function advance(seconds: number) {
    scene.time += seconds;
    const step = seconds / 2.2;
    scene.night += Math.max(-step, Math.min(step, target - scene.night));

    boost = Math.max(0, boost - seconds / 2.65);
    scene.wake = Math.sin(Math.PI * boost);
    scene.ferry += scene.direction * seconds * (3 + 19 * scene.wake);
    if (scene.ferry >= 123 || scene.ferry <= 21) {
      scene.direction *= -1;
      scene.ferry = Math.max(21, Math.min(123, scene.ferry));
    }

    if (scene.flight) {
      scene.flight.progress += seconds / (scene.flight.star ? 1.7 : 3.25);
      if (scene.flight.progress >= 1) scene.flight = null;
    }
  }

  function tick() {
    window.clearTimeout(timer);
    if (!visible || document.hidden) {
      last = 0;
      return;
    }
    const now = performance.now();
    if (reduced.matches) {
      scene.night = target;
    } else if (last) {
      advance(Math.min((now - last) / 1000, 0.16));
    }
    last = now;
    drawSaigon(ctx, scene);

    // The pixel grid needs only 12 fps at rest. Use smaller steps for short flights.
    if (!reduced.matches) {
      timer = window.setTimeout(tick, scene.flight ? 50 : scene.night !== target ? 58 : 84);
    } else if (scene.flight || scene.wake) {
      // A still illustration briefly confirms a tap without playing motion.
      timer = window.setTimeout(resetEffects, 1400);
    }
  }

  function resetEffects() {
    scene.flight = null;
    boost = scene.wake = last = 0;
    tick();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    tick();
  });
  observer.observe(canvas);
  document.addEventListener("visibilitychange", tick);
  reduced.addEventListener("change", resetEffects);
  tick();
  canvas.dataset.ready = "";

  return {
    setNight(dark: boolean) {
      if (target === Number(dark)) return;
      target = Number(dark);
      scene.flight = null;
      if (!visible || document.hidden) scene.night = target;
      tick();
    },
    fly() {
      scene.flight = { star: Boolean(target), progress: reduced.matches ? 0.35 : 0 };
      tick();
    },
    accelerate() {
      if (scene.ferry > 104) scene.direction = -1;
      if (scene.ferry < 40) scene.direction = 1;
      if (reduced.matches) scene.wake = 1;
      else boost = 1;
      tick();
    },
    dispose() {
      observer.disconnect();
      document.removeEventListener("visibilitychange", tick);
      reduced.removeEventListener("change", resetEffects);
      window.clearTimeout(timer);
      delete canvas.dataset.ready;
    },
  };
}

export default function LivingSaigon() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const city = useRef<ReturnType<typeof animateCity> | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    if (!element || !ctx) return;
    const animation = animateCity(element, ctx);
    city.current = animation;
    return () => {
      city.current = null;
      animation.dispose();
    };
  }, []);

  useEffect(() => {
    if (resolvedTheme) city.current?.setNight(resolvedTheme === "dark");
  }, [resolvedTheme]);

  return (
    <figure>
      <div className="skyline">
        <canvas
          ref={canvas}
          width={width}
          height={height}
          role="img"
          aria-label="The Saigon River and Ho Chi Minh City skyline in pixel art"
        />
        <button
          type="button"
          className="sky"
          aria-label="Launch a paper plane by day or a shooting star by night"
          onClick={() => city.current?.fly()}
        />
        <button
          type="button"
          className="river"
          aria-label="Speed up the river ferry"
          onClick={() => city.current?.accelerate()}
        />
      </div>
      <figcaption>Saigon, Vietnam</figcaption>
    </figure>
  );
}
