"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { profile } from "../profile";

const links = [
  { href: "/about", label: "Experience" },
  { href: "/work", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const subscribeToNothing = () => () => {};

function subscribeToPosition(update: () => void) {
  // Next.js can change only the hash through pushState, without scrolling.
  const historyEvents = "navigation" in window && window.navigation instanceof EventTarget
    ? window.navigation
    : null;
  // Wait for Next.js to finish committing the new URL before updating React.
  const afterNavigation = () => queueMicrotask(update);
  historyEvents?.addEventListener("currententrychange", afterNavigation);
  const observer = new ResizeObserver(update);
  observer.observe(document.body);
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  return () => {
    observer.disconnect();
    historyEvents?.removeEventListener("currententrychange", afterNavigation);
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
    window.removeEventListener("hashchange", update);
    window.removeEventListener("popstate", update);
  };
}

function visibleSection() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (atBottom && (window.scrollY > 0 || location.hash === "#contact")) return "#contact";
  if (location.pathname !== "/" || window.scrollY <= 0) return null;

  for (const [id, href] of [["projects", "/work"], ["experience", "/about"]]) {
    const rect = document.getElementById(id)?.getBoundingClientRect();
    if (rect && rect.top <= 100 && rect.bottom > 100) return href;
  }
  return null;
}

export default function Navbar() {
  const pathname = usePathname();
  const section = useSyncExternalStore(subscribeToPosition, visibleSection, () => null);
  const active = section ?? pathname;
  const hasContact = pathname === "/" || links.some(({ href }) => href === pathname);
  const [hovered, setHovered] = useState<string | null>(null);
  const navigation = useRef<HTMLElement>(null);
  const selected = hovered ?? active;
  const { setTheme, resolvedTheme } = useTheme();
  // Match the server markup until React can read the browser's theme.
  const isHydrated = useSyncExternalStore(subscribeToNothing, () => true, () => false);
  const isDark = resolvedTheme === "dark";

  useLayoutEffect(() => {
    const nav = navigation.current;
    if (!nav) return;
    const link = nav.querySelector<HTMLElement>("[data-highlight]");
    if (!link) return;

    const position = () => {
      nav.style.setProperty("--tab-left", `${link.offsetLeft}px`);
      nav.style.setProperty("--tab-width", `${link.offsetWidth}px`);
    };
    position();
    const observer = new ResizeObserver(position);
    observer.observe(nav);
    observer.observe(link);
    return () => observer.disconnect();
  }, [selected]);

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label={`${profile.name} home`}>
        <span className="wordmark-logo">
          <Image src="/logo.png" alt="" width={64} height={64} loading="eager" />
        </span>
        <span className="wordmark-name">{profile.name}</span>
      </Link>
      <div className="header-actions">
        <nav
          ref={navigation}
          className="top-navigation"
          aria-label="Primary"
          onPointerLeave={() => setHovered(null)}
          onKeyDown={() => setHovered(null)}
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href === "#contact" && !hasContact ? "/#contact" : href}
              aria-current={active === href ? (pathname === href ? "page" : "location") : undefined}
              data-highlight={selected === href ? "" : undefined}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovered(href);
              }}
              onNavigate={() => setHovered(null)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button
          className="theme-toggle"
          type="button"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          aria-label="Dark theme"
          aria-pressed={isHydrated && resolvedTheme ? isDark : undefined}
        >
          <Moon className="theme-moon" size={18} aria-hidden="true" />
          <Sun className="theme-sun" size={18} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
