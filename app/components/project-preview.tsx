"use client";

import {
  ArrowsOutSimpleIcon,
  MagnifyingGlassMinusIcon,
  MagnifyingGlassPlusIcon,
  XIcon,
} from "@phosphor-icons/react";
import Image from "next/image";
import { useRef, useState } from "react";

type PreviewProps = { title: string; src: string; alt: string };

export default function ProjectPreview({ title, src, alt }: PreviewProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const animation = useRef<Animation | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const ZoomIcon = zoomed ? MagnifyingGlassMinusIcon : MagnifyingGlassPlusIcon;

  function togglePreview(open: boolean) {
    const modal = dialog.current;
    const button = trigger.current;
    if (!modal || !button || modal.dataset.closing) return;

    if (open) modal.showModal();
    const finish = () => {
      animation.current = null;
      if (!open) {
        modal.close();
        setZoomed(false);
        delete modal.dataset.closing;
        button.focus({ preventScroll: true });
      }
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animation.current?.cancel();
      finish();
      return;
    }

    if (!open) modal.dataset.closing = "true";
    // Start a quick dismissal at the current frame, even mid-expansion.
    const current = getComputedStyle(modal);
    const expanded = { transform: current.transform, opacity: current.opacity };
    animation.current?.cancel();
    const small = button.getBoundingClientRect();
    const large = modal.getBoundingClientRect();
    const dx = small.left - large.left + (small.width - large.width) / 2;
    const dy = small.top - large.top + (small.height - large.height) / 2;
    const collapsed = {
      transform: `translate(${dx}px, ${dy}px) scale(${small.width / large.width})`,
      opacity: 0.65,
    };
    const transition = modal.animate(open ? [collapsed, expanded] : [expanded, collapsed], {
      duration: open ? 290 : 185,
      easing: "cubic-bezier(.22, 1, .36, 1)",
    });
    animation.current = transition;
    transition.onfinish = finish;
  }

  return (
    <>
      <button
        ref={trigger}
        className="project-preview"
        data-visual
        type="button"
        aria-label={`Enlarge ${title} screenshot`}
        aria-haspopup="dialog"
        onClick={() => togglePreview(true)}
      >
        <Image src={src} alt={alt} fill unoptimized loading="eager" />
        <span className="preview-icon"><ArrowsOutSimpleIcon size={18} aria-hidden="true" /></span>
      </button>
      <dialog
        ref={dialog}
        className="preview-dialog"
        aria-label={`${title} screenshot`}
        onCancel={(event) => {
          event.preventDefault();
          togglePreview(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) togglePreview(false);
        }}
      >
        <div className="preview-viewport" tabIndex={zoomed ? 0 : -1}>
          <div className="preview-canvas">
            <Image src={src} alt={alt} fill unoptimized loading="eager" />
          </div>
        </div>
        <button
          type="button"
          className="preview-icon"
          aria-label="Close screenshot"
          onClick={() => togglePreview(false)}
        >
          <XIcon size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="preview-icon preview-zoom"
          aria-label="2× zoom"
          aria-pressed={zoomed}
          onClick={() => setZoomed(!zoomed)}
        >
          <ZoomIcon size={20} aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
