"use client";

import {
  ArrowsSplitIcon, BrowsersIcon, CloudIcon, CpuIcon, CreditCardIcon, DatabaseIcon,
  FlowArrowIcon, HardDrivesIcon, InfoIcon, PackageIcon, PlayIcon, ShoppingBagIcon,
  StackIcon, StopIcon, WebhooksLogoIcon,
} from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import type { FlowKind } from "../../../components/project-media";
import styles from "../study.module.css";

const infrastructure = [
  { Icon: BrowsersIcon, name: "Next.js", role: "Web client", detail: "The browser sends a request to the API when someone opens their feed, reads a post or uploads an image." },
  { Icon: ArrowsSplitIcon, name: "ALB", role: "Routing", detail: "The Application Load Balancer directs incoming HTTP requests to the application running on Amazon ECS." },
  { Icon: CpuIcon, name: "ECS Fargate", role: "NestJS API", detail: "The NestJS service handles the request and coordinates access to persistent records, cached feeds and media." },
  { Icon: DatabaseIcon, name: "RDS", role: "PostgreSQL", detail: "PostgreSQL stores persistent records, including users, posts and follow relationships." },
  { Icon: StackIcon, name: "ElastiCache", role: "Redis", detail: "Redis holds the feed entries prepared when authors publish. The API reads those entries when a follower opens their home feed." },
  { Icon: HardDrivesIcon, name: "S3", role: "Media", detail: "Amazon S3 stores uploaded images. The moderation workflow uses Amazon Rekognition to analyze their content." },
];

const payments = [
  { Icon: ShoppingBagIcon, name: "Checkout", role: "Next.js", detail: "The customer chooses a payment method and starts checkout for an order." },
  { Icon: CreditCardIcon, name: "Provider", role: "Stripe / SePay", detail: "The chosen provider processes the payment and sends a confirmation event to the store." },
  { Icon: WebhooksLogoIcon, name: "Webhook", role: "NestJS API", detail: "The backend receives the provider’s event and connects the confirmation to its order." },
  { Icon: PackageIcon, name: "Order", role: "Paid", detail: "The order state machine applies the transition to paid after confirmation. The customer can leave checkout before this happens." },
];

export default function Architecture({ flow }: { flow: FlowKind }) {
  const aws = flow === "feed.pipeline";
  const nodes = aws ? infrastructure : payments;
  const [selected, setSelected] = useState(2);
  const [destination, setDestination] = useState<number | null>(null);
  const tracing = destination !== null;
  const Action = tracing ? StopIcon : PlayIcon;
  const Diagram = aws ? CloudIcon : FlowArrowIcon;
  const target = aws ? (selected >= 3 ? selected : 4) : 3;

  useEffect(() => {
    if (destination === null) return;
    const timer = window.setTimeout(() => {
      if (selected === 2) {
        setSelected(destination);
        setDestination(null);
      } else {
        setSelected(selected + 1);
      }
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [destination, selected]);

  function node(index: number) {
    const { Icon, name, role } = nodes[index];
    return (
      <button
        key={name}
        type="button"
        className={styles.node}
        aria-pressed={selected === index}
        onClick={() => {
          setDestination(null);
          setSelected(index);
        }}
      >
        <Icon size={23} aria-hidden="true" />
        <span>{name}<small>{role}</small></span>
      </button>
    );
  }

  return (
    <section className={styles.diagram} aria-label={aws ? "AWS architecture" : "Payment flow"}>
      <div className={styles.toolbar}>
        <h2><Diagram size={17} aria-hidden="true" /> {aws ? "AWS infrastructure" : "Order confirmation"}</h2>
        <button
          type="button"
          className="button-primary"
          onClick={() => {
            setDestination(tracing ? null : target);
            if (!tracing) setSelected(0);
          }}
        >
          <Action size={16} aria-hidden="true" />
          {tracing ? "Stop" : aws ? "Trace request" : "Trace payment"}
        </button>
      </div>
      <div className={styles.network}>
        {node(0)}
        <div className={styles.route} />
        {node(1)}
        <div className={styles.route} />
        {node(2)}
        {aws ? <div className={styles.fork}><div className={styles.route} /></div> : <div className={styles.route} />}
        {aws ? <div className={styles.targets}>{[3, 4, 5].map(node)}</div> : node(3)}
      </div>
      <div className={styles.explain} role="status" aria-atomic="true">
        <InfoIcon size={18} aria-hidden="true" />
        <div key={selected}>
          <h3>{nodes[selected].name} · {nodes[selected].role}</h3>
          <p>{nodes[selected].detail}</p>
        </div>
      </div>
    </section>
  );
}
