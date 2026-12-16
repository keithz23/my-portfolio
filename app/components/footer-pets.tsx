"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, type ReactNode } from "react";
import { drawPets, petWidth, type PetScene } from "./pet-scene";

function animatePets(canvas: HTMLCanvasElement, button: HTMLButtonElement, ctx: CanvasRenderingContext2D) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let dark = document.documentElement.classList.contains("dark");
  const scene: PetScene = { time: 0, night: Number(dark), action: null, age: 0 };
  let timer: number | undefined;
  let last = 0;
  let visible = false;

  function reset() {
    scene.action = null;
    scene.age = last = 0;
    tick();
  }

  function tick() {
    window.clearTimeout(timer);
    if (!visible || document.hidden) {
      last = 0;
      return;
    }
    const now = performance.now();
    const dt = last ? Math.min((now - last) / 1000, 0.15) : 0;
    last = now;
    if (reduced.matches) {
      scene.night = Number(dark);
      drawPets(ctx, scene);
      if (scene.action) timer = window.setTimeout(reset, 1500);
      return;
    }
    scene.time += dt;
    const step = dt / 1.6;
    scene.night += Math.max(-step, Math.min(step, Number(dark) - scene.night));
    if (scene.action) {
      scene.age += dt;
      const duration = scene.action === "stretch" ? 2.7 : scene.action === "fetch" ? 4 : 6;
      if (scene.age >= duration) scene.action = null;
    }
    drawPets(ctx, scene);
    timer = window.setTimeout(tick, scene.action ? 33 : 84);
  }

  // Keep both sprites 54 pixels wide, even when the footer changes size.
  function resize() {
    const scale = button.getBoundingClientRect().width / petWidth;
    if (!scale) return;
    canvas.width = Math.round(canvas.clientWidth / scale);
    canvas.height = Math.round(canvas.clientHeight / scale);
    drawPets(ctx, scene);
    canvas.dataset.ready = "";
  }

  const size = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    tick();
  });
  size.observe(canvas);
  visibility.observe(canvas);
  document.addEventListener("visibilitychange", tick);
  reduced.addEventListener("change", reset);
  resize();

  return {
    setNight(value: boolean) {
      if (dark === value) return;
      dark = value;
      if (!visible || document.hidden) scene.night = Number(dark);
      reset();
    },
    play(pet: "cat" | "corgi") {
      if (scene.action && scene.age < 0.5) return;
      scene.action = dark ? pet : pet === "cat" ? "stretch" : "fetch";
      // A single pose gives feedback without motion when reduced motion is on.
      scene.age = reduced.matches ? (dark ? 2.35 : pet === "cat" ? 1 : 1.82) : 0;
      last = 0;
      tick();
    },
    dispose() {
      size.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", tick);
      reduced.removeEventListener("change", reset);
      window.clearTimeout(timer);
      delete canvas.dataset.ready;
    },
  };
}

export default function FooterPets({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const cat = useRef<HTMLButtonElement>(null);
  const animation = useRef<ReturnType<typeof animatePets> | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    if (!element || !ctx || !cat.current) return;
    const pets = animatePets(element, cat.current, ctx);
    animation.current = pets;
    return () => {
      pets.dispose();
      animation.current = null;
    };
  }, []);

  useEffect(() => {
    if (resolvedTheme) animation.current?.setNight(resolvedTheme === "dark");
  }, [resolvedTheme]);

  return (
    <footer className="portfolio-footer">
      <canvas ref={canvas} aria-hidden="true" />
      <button
        type="button"
        className="footer-pet"
        ref={cat}
        aria-label="Wake the cat by day or watch fireflies by night"
        onClick={() => animation.current?.play("cat")}
      />
      <div className="footer-links">{children}</div>
      <button
        type="button"
        className="footer-pet"
        aria-label="Play ball with the corgi by day or watch fireflies by night"
        onClick={() => animation.current?.play("corgi")}
      />
    </footer>
  );
}
