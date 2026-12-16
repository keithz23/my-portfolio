"use client";

import { ArrowUpRightIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useRef, type ReactNode } from "react";
import { profile } from "../../profile";
import CopyEmail from "../copy-email";

export function openContact() {
  document.querySelector<HTMLDialogElement>("#contact")?.showModal();
}

export function ContactButton({ children, highlighted, onHover }: {
  children: ReactNode;
  highlighted?: boolean;
  onHover?: () => void;
}) {
  return (
    <button type="button" aria-haspopup="dialog" aria-controls="contact"
      data-highlight={highlighted ? "" : undefined}
      onPointerEnter={event => { if (event.pointerType === "mouse") onHover?.(); }}
      onClick={openContact}>
      {children}
    </button>
  );
}

export default function ContactDialog() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const followHash = () => { if (location.hash === "#contact") openContact(); };
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);

  return (
    <dialog id="contact" ref={dialog} aria-labelledby="contact-title"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onClose={() => {
        if (location.hash === "#contact") history.replaceState(history.state, "", location.pathname + location.search);
      }}>
      <div className="contact-body">
        <header>
          <h2 id="contact-title">Get in touch</h2>
          <button type="button" className="theme-toggle" aria-label="Close contact" onClick={() => dialog.current?.close()}>
            <XIcon aria-hidden="true" size={18} />
          </button>
        </header>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="profile-actions">
          <CopyEmail primary />
          {profile.openToWork && <span className="availability">Open to work</span>}
        </div>
        <div className="contact-links">
          <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRightIcon size={14} aria-hidden="true" />
          </a>
          <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRightIcon size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </dialog>
  );
}
