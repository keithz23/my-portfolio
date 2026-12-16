"use client";

import {
  ArrowUpRightIcon, BriefcaseIcon, EnvelopeSimpleIcon, FolderOpenIcon,
  GithubLogoIcon, HouseIcon, LinkedinLogoIcon, MoonIcon, SunIcon,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { profile } from "../profile";
import { ContactButton } from "./section/contact";

const links = [
  { href: "/", label: "Home", Icon: HouseIcon },
  { href: "/about", label: "Experience", Icon: BriefcaseIcon },
  { href: "/work", label: "Projects", Icon: FolderOpenIcon },
];

const accents = [
  ["clay", "Terracotta"], ["forest", "Pine"], ["sea", "Sea blue"], ["iris", "Iris"],
];

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("accentchange", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("accentchange", update);
  };
}

let sessionAccent: string | undefined;

function getAccent() {
  if (sessionAccent) return sessionAccent;
  try {
    const saved = localStorage.getItem("portfolio-accent");
    if (saved && accents.some(([value]) => value === saved)) return saved;
  } catch { /* Storage may be disabled. */ }
  return "clay";
}

function setAccent(value: string) {
  try {
    localStorage.setItem("portfolio-accent", value);
    sessionAccent = undefined;
  } catch {
    sessionAccent = value;
  }
  window.dispatchEvent(new Event("accentchange"));
}

export function Identity() {
  return (
    <div className="identity">
      <Image src="/keith-vuong.webp" alt={profile.name} width={94} height={94} unoptimized loading="eager" />
      <p>Full-stack developer</p>
      {profile.openToWork && <span className="availability">Open to work</span>}
    </div>
  );
}

export function AccentPicker() {
  const accent = useSyncExternalStore(subscribe, getAccent, () => "clay");
  useLayoutEffect(() => {
    document.documentElement.dataset.accent = accent;
  }, [accent]);

  return (
    <div className="swatches" role="group" aria-label="Accent color">
      {accents.map(([value, label]) => (
        <button type="button" key={value} data-color={value} aria-label={label}
          aria-pressed={accent === value} onClick={() => setAccent(value)} />
      ))}
    </div>
  );
}

const subscribeToNothing = () => () => {};

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const hydrated = useSyncExternalStore(subscribeToNothing, () => true, () => false);
  const dark = resolvedTheme === "dark";

  return (
    <button className="theme-toggle" type="button" aria-label="Dark theme"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-pressed={hydrated && resolvedTheme ? dark : undefined}>
      <MoonIcon className="theme-moon" size={17} aria-hidden="true" />
      <SunIcon className="theme-sun" size={17} aria-hidden="true" />
    </button>
  );
}

export default function Navbar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const active = pathname.startsWith("/work/") ? "/work" : pathname;
  const [hovered, setHovered] = useState<string | null>(null);
  const navigation = useRef<HTMLElement>(null);
  const selected = hovered ?? active;

  useLayoutEffect(() => {
    const nav = navigation.current;
    const link = nav?.querySelector<HTMLElement>("[data-highlight]");
    if (!nav || !link) return;
    const position = () => {
      nav.style.setProperty("--tab-x", `${link.offsetLeft}px`);
      nav.style.setProperty("--tab-y", `${link.offsetTop}px`);
      nav.style.setProperty("--tab-width", `${link.offsetWidth}px`);
      nav.style.setProperty("--tab-height", `${link.offsetHeight}px`);
    };
    position();
    const observer = new ResizeObserver(position);
    observer.observe(nav);
    observer.observe(link);
    return () => observer.disconnect();
  }, [selected]);

  return (
    <header className="site-header">
      <div className="sidebar">
        <Link className="wordmark" href="/" aria-label={`${profile.name} home`}>
          <span className="wordmark-logo">
            <Image src="/logo.png" alt="" width={64} height={64} loading="eager" />
          </span>
          {profile.name}
        </Link>
        <Identity />
        <nav ref={navigation} className="top-navigation" aria-label="Primary"
          onPointerLeave={() => setHovered(null)} onKeyDown={() => setHovered(null)}>
          {links.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={active === href ? "page" : undefined}
              data-highlight={selected === href ? "" : undefined}
              onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(href); }}
              onNavigate={() => setHovered(null)}
            >
              <Icon size={17} aria-hidden="true" />{label}
            </Link>
          ))}
          <ContactButton highlighted={selected === "#contact"} onHover={() => setHovered("#contact")}>
            <EnvelopeSimpleIcon size={17} aria-hidden="true" />Contact
          </ContactButton>
        </nav>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <GithubLogoIcon size={17} aria-hidden="true" />GitHub<ArrowUpRightIcon size={13} aria-hidden="true" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <LinkedinLogoIcon size={17} aria-hidden="true" />LinkedIn<ArrowUpRightIcon size={13} aria-hidden="true" />
          </a>
        </div>
        <div className="header-actions">
          {children}
          <ThemeToggle />
        </div>
        <AccentPicker />
      </div>
    </header>
  );
}
