"use client";

import {
  ArrowCounterClockwiseIcon, CreditCardIcon, DatabaseIcon, FlowArrowIcon,
  XIcon, NotePencilIcon, PackageIcon, PauseIcon, PlayIcon, QrCodeIcon,
  TreeStructureIcon, UserIcon, WebhooksLogoIcon, type Icon,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./project-media.module.css";

export type FlowKind = "feed.pipeline" | "commerce.flow";

export default function ProjectMedia({ flow, title }: { flow: FlowKind; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="text-link" aria-haspopup="dialog"
        onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
        View flow <PlayIcon size={13} weight="fill" aria-hidden="true" />
      </button>
      <dialog className={styles.media} ref={dialog} aria-label={`${title} flow`}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onClose={() => setOpen(false)}>
        <button className={styles.close} type="button" aria-label="Close flow" onClick={() => dialog.current?.close()}>
          <XIcon size={18} aria-hidden="true" />
        </button>
        {open && <ProjectFlow flow={flow} />}
      </dialog>
    </>
  );
}

const stepMs = 1600;
const providers = ["Stripe", "SePay"] as const;
const feeds = ["Feed A", "Feed B", "Feed C"];
type Playback = "idle" | "running" | "paused" | "finished";

function ProjectFlow({ flow }: { flow: FlowKind }) {
  const social = flow === "feed.pipeline";
  const [provider, setProvider] = useState(0);
  const [playback, setPlayback] = useState<Playback>("idle");
  const [step, setStep] = useState(0);
  const [inspected, setInspected] = useState("");
  const remaining = useRef(stepMs);
  const running = playback === "running";
  const paused = playback === "paused";
  const finished = playback === "finished";
  const Action = running ? PauseIcon : finished ? ArrowCounterClockwiseIcon : PlayIcon;
  const FlowIcon = social ? TreeStructureIcon : FlowArrowIcon;

  // Only schedule the next step. CSS handles packet motion between nodes.
  useEffect(() => {
    if (!running) return;
    const start = performance.now();
    const delay = remaining.current;
    let completed = false;
    const timer = window.setTimeout(() => {
      completed = true;
      remaining.current = stepMs;
      setStep(step + 1);
      if (step === 1) setPlayback("finished");
    }, delay);
    return () => {
      window.clearTimeout(timer);
      if (!completed) remaining.current = Math.max(0, delay - (performance.now() - start));
    };
  }, [running, step]);

  function play() {
    if (!paused && !running) {
      remaining.current = stepMs;
      setInspected("");
      setStep(0);
    }
    setPlayback(running ? "paused" : "running");
  }

  const messages = social
    ? ["A new post is published.", "Redis adds the post to each feed.", "All three feeds show the post."]
    : [`${providers[provider]} confirms payment.`, "The backend receives the webhook.", "Order marked as paid."];
  const overview = social ? "One post, three follower feeds" : "Payment confirmation";
  let status = messages[step];
  if (playback === "idle" && !inspected) status = overview;
  if (social && step === 2 && inspected) status = `${inspected} receives the post.`;

  function node(index: number, label: string, Glyph: Icon, gateway?: number) {
    const enabled = gateway === undefined || gateway === provider;
    const active = index === step && enabled && (!social || !inspected || inspected === label);
    return (
      <button
        type="button"
        key={!social && index === 2 ? "order" : label}
        className={styles.node}
        data-active={active || undefined}
        data-done={(index < step && enabled) || undefined}
        aria-pressed={gateway === undefined ? undefined : enabled}
        onClick={() => {
          setPlayback("idle");
          setInspected(label);
          setStep(index);
          if (gateway !== undefined) setProvider(gateway);
        }}
      >
        <Glyph size={22} aria-hidden="true" />
        {label}
      </button>
    );
  }

  function wires(index: number) {
    // The two gateways converge on the webhook. Redis fans out to three feeds.
    const split = social && index === 1;
    const merge = !social && index === 0;
    const branches = split ? [-1, 0, 1] : merge ? [-0.5, 0.5] : [0];
    return (
      <svg className={styles.wires} viewBox="0 -75 40 150" preserveAspectRatio="none" aria-hidden="true">
        {branches.map((offset, i) => {
          const from = merge ? offset * 50 : 0;
          const to = split ? offset * 50 : 0;
          const d = `M0 ${from} C20 ${from} 20 ${to} 40 ${to}`;
          const enabled = !merge || provider === i;
          return (
            <g key={offset} data-off={!enabled || undefined} data-lit={index < step && enabled || undefined}>
              <path d={d} />
              {enabled && index === step && (running || paused) && (
                <path d={d} className={styles.packet} pathLength={100} />
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <div
      className={styles.flow}
      data-commerce={!social || undefined}
      data-paused={paused || undefined}
      style={{ "--step-time": `${stepMs}ms` } as CSSProperties}
    >
      <div className={styles.name}><FlowIcon size={17} aria-hidden="true" />{flow}</div>
      <div className={styles.diagram}>
        {social ? node(0, "Post", NotePencilIcon) : (
          <div className={styles.stack} role="group" aria-label="Payment provider">
            {node(0, providers[0], CreditCardIcon, 0)}
            {node(0, providers[1], QrCodeIcon, 1)}
          </div>
        )}
        {wires(0)}
        {social ? node(1, "Redis", DatabaseIcon) : node(1, "Webhook", WebhooksLogoIcon)}
        {wires(1)}
        {social ? (
          <div className={styles.stack}>
            {feeds.map(feed => node(2, feed, UserIcon))}
          </div>
        ) : node(2, step === 2 ? "Paid" : playback === "idle" ? "Order" : "Pending", PackageIcon)}
      </div>
      <div className={styles.controls}>
        <p role="status">{status}</p>
        <button type="button" className={styles.run} onClick={play}>
          <Action size={16} aria-hidden="true" />
          {running ? "Pause" : paused ? "Resume" : finished ? "Replay" : "Run demo"}
        </button>
      </div>
    </div>
  );
}
