import type { FlowKind } from "../components/project-media";

export type Project = {
  title: string;
  label: string;
  description: string;
  highlights: string[];
  tech: string[];
};

export type FeaturedProject = Project & {
  slug: string;
  diagram: string;
  study: { problem: string; solution: string; result: string };
  flow: FlowKind;
  summary: string;
  contribution: string;
  github: string;
  image: { src: string; alt: string };
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Bluesky Social",
    slug: "bluesky-social",
    diagram: "AWS architecture",
    summary: "How do you get one post into every follower’s feed? I used Redis to do the work when the author publishes.",
    study: {
      problem: "A single post can appear in many home feeds. Building each feed from scratch would repeat the same work every time someone opened the app.",
      solution: "I used Redis to distribute new posts to followers’ feeds when the author publishes. This moves work to the publishing step, which gets more expensive for accounts with many followers.",
      result: "When a follower opens the app, the API can read a prepared list of posts from Redis without rebuilding the timeline from all the accounts they follow.",
    },
    flow: "feed.pipeline",
    label: "Full-stack social platform",
    description:
      "A social network for sharing posts, following accounts, and starting conversations.",
    contribution: "I built Redis-backed feeds, real-time chat, and image moderation.",
    image: {
      src: "/projects/bluesky-home.webp",
      alt: "Konekt home feed with a sample photo post and controls to like, reply, repost, and save",
    },
    highlights: [
      "Redis-backed fan-out feeds and rate limiting",
      "Socket.IO chat and real-time notifications",
      "AWS Rekognition-powered image analysis and moderation workflow",
      "JWT, OTP, RBAC, and audit logging",
      "ECS Fargate, ALB, RDS, ElastiCache, and S3",
    ],
    tech: [
      "Next.js",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "AWS Rekognition",
    ],
    github: "https://github.com/keithz23/social-platform",
  },
  {
    title: "EcomGrove",
    slug: "ecomgrove",
    diagram: "Payment flow",
    summary: "What if a shopper closes the tab after paying? Stripe and SePay webhooks let the store confirm the order.",
    study: {
      problem: "A customer can close the checkout page while a payment is still processing. A redirect alone cannot tell the store whether the payment went through.",
      solution: "I connected Stripe and SePay to the NestJS backend through webhooks. A state machine controls which order status changes are allowed after a payment event.",
      result: "A confirmed payment can update the order even if the customer has left checkout. The admin portal can show the updated status without waiting for the customer to return.",
    },
    flow: "commerce.flow",
    label: "E-commerce platform",
    description:
      "An online storefront with an admin portal for managing products and orders.",
    contribution: "I integrated Stripe and SePay payments with webhook-driven order updates.",
    image: {
      src: "/projects/ecomgrove.webp",
      alt: "EcomGrove storefront product catalog",
    },
    highlights: [
      "Stripe and SePay payment gateways with webhook-based confirmation and state machine-driven order status updates",
      "JWT and RBAC authorization",
      "Redis caching for backend workloads",
      "Next.js SSR for product pages",
    ],
    tech: ["Next.js", "TypeScript", "NestJS", "Stripe", "SePay", "Redis"],
    github: "https://github.com/keithz23/EcomGrove",
  },
];
