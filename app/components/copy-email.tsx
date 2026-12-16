"use client";

import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { profile } from "../profile";

export function useCopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return { copy, copied: status === "copied", manual: status === "manual" };
}

export function ManualCopy() {
  return (
    <span className="manual-copy" role="status">
      Copy manually
      <input
        aria-label="Email address"
        value={profile.email}
        readOnly
        onFocus={event => event.currentTarget.select()}
        onClick={event => event.currentTarget.select()}
      />
    </span>
  );
}

export default function CopyEmail({ primary = false }: { primary?: boolean }) {
  const { copy, copied, manual } = useCopyEmail();
  return (
    <>
      <button
        type="button"
        className={`copy-email ${primary ? "button-primary" : "text-link"}`}
        onClick={copy}
        data-copied={copied || undefined}
        aria-live="polite"
      >
        {copied ? <CheckIcon size={18} weight="bold" aria-hidden="true" /> : <CopyIcon size={18} aria-hidden="true" />}
        {copied ? "Copied" : "Copy email"}
      </button>
      {manual && <ManualCopy />}
    </>
  );
}
