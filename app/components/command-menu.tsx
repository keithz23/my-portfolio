"use client";

import {
  ArrowBendDownLeftIcon, BookOpenIcon, BriefcaseIcon, CheckIcon, CopyIcon,
  EnvelopeSimpleIcon, HouseIcon, MagnifyingGlassIcon, MoonIcon, SquaresFourIcon,
  SunIcon, TreeStructureIcon, type Icon,
} from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import type { FeaturedProject } from "../work/projects";
import { ManualCopy, useCopyEmail } from "./copy-email";
import { openContact } from "./section/contact";
import styles from "./command-menu.module.css";

type MenuProps = { projects: Pick<FeaturedProject, "title" | "slug" | "diagram">[] };
type Command = { label: string; icon: Icon; href: string } | {
  label: string; icon: Icon; action: "copy" | "theme";
};

export default function CommandMenu({ projects }: MenuProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const modal = dialog.current!;
    function shortcut(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k" || event.repeat) return;
      if (!modal.open && document.querySelector("dialog[open]")) return;
      event.preventDefault();
      if (modal.open) modal.close();
      else setOpen(true);
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        aria-label="Command menu"
        aria-keyshortcuts="Meta+K Control+K"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <MagnifyingGlassIcon size={18} aria-hidden="true" />
        <kbd>⌘ K</kbd>
      </button>
      <dialog
        className={styles.dialog}
        aria-label="Command menu"
        ref={dialog}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => setOpen(false)}
      >
        {open && <Commands projects={projects} close={() => dialog.current?.close()} />}
      </dialog>
    </>
  );
}

function Commands({ projects, close }: MenuProps & { close: () => void }) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  const { copy, copied, manual } = useCopyEmail();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const commands: Command[] = [
    { label: "Home", icon: HouseIcon, href: "/" },
    { label: "Experience", icon: BriefcaseIcon, href: "/about" },
    { label: "Projects", icon: SquaresFourIcon, href: "/work" },
    ...projects.flatMap(({ title, slug, diagram }) => [
      { label: `${title} · Case study`, icon: BookOpenIcon, href: `/work/${slug}` },
      { label: `${title} · ${diagram}`, icon: TreeStructureIcon, href: `/work/${slug}/architecture` },
    ]),
    { label: "Contact", icon: EnvelopeSimpleIcon, href: "#contact" },
    { label: "Copy email", icon: CopyIcon, action: "copy" },
    { label: `Switch to ${dark ? "light" : "dark"} mode`, icon: dark ? SunIcon : MoonIcon, action: "theme" },
  ];
  const results = commands.filter(item => item.label.toLowerCase().includes(query.trim().toLowerCase()));

  function run(command: Command) {
    if ("href" in command) {
      close();
      if (command.href === "#contact") openContact();
      else router.push(command.href);
    } else if (command.action === "theme") {
      close();
      setTheme(dark ? "light" : "dark");
    } else {
      void copy();
    }
  }

  return (
    <div>
      <div className={styles.search}>
        <MagnifyingGlassIcon size={20} aria-hidden="true" />
        <input
          autoFocus
          aria-label="Search commands"
          placeholder="Search commands…"
          role="combobox"
          aria-expanded="true"
          aria-controls="command-results"
          aria-activedescendant={results.length ? `command-${selected}` : undefined}
          autoComplete="off"
          value={query}
          onChange={event => {
            setQuery(event.target.value);
            setSelected(0);
            list.current?.scrollTo(0, 0);
          }}
          onKeyDown={event => {
            if (event.nativeEvent.isComposing || !results.length) return;
            if (event.key === "Enter") {
              event.preventDefault();
              run(results[selected]);
            } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              const delta = event.key === "ArrowDown" ? 1 : -1;
              const index = (selected + delta + results.length) % results.length;
              setSelected(index);
              list.current?.children[index]?.scrollIntoView({ block: "nearest", behavior: "instant" });
            }
          }}
        />
        <button type="button" onClick={close} aria-label="Close command menu">Esc</button>
      </div>
      <div className={styles.list} id="command-results" role="listbox" aria-label="Commands" ref={list}>
        {results.map((command, index) => {
          const success = copied && "action" in command && command.action === "copy";
          const Icon = success ? CheckIcon : command.icon;
          return (
            <button
              type="button"
              key={command.label}
              id={`command-${index}`}
              role="option"
              tabIndex={-1}
              aria-selected={index === selected}
              onPointerMove={event => {
                if (event.pointerType === "mouse") setSelected(index);
              }}
              onMouseDown={event => event.preventDefault()}
              onClick={() => run(command)}
            >
              <Icon size={18} aria-hidden="true" />
              {success ? "Email copied" : command.label}
              {index === selected && <ArrowBendDownLeftIcon size={16} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      {!results.length && <p role="status" className={styles.empty}>No matching commands</p>}
      <div className={styles.hint} role="status">
        {manual ? <ManualCopy /> : copied ? "Email copied" : "↑ ↓  Navigate  ·  Enter  Select  ·  Esc  Close"}
      </div>
    </div>
  );
}
