"use client";

import type { ComponentType, SVGProps } from "react";
import { Button, Card, Chip } from "@heroui/react";
import {
  ArrowRotateRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Gear,
} from "@gravity-ui/icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 0c.82 6.9 4.28 10.36 12 12-7.72 1.64-11.18 5.1-12 12-.82-6.9-4.28-10.36-12-12C7.72 10.36 11.18 6.9 12 0Z" />
    </svg>
  );
}

const features: {
  title: string;
  description: string;
  icon: Icon;
  tint: string;
}[] = [
  {
    title: "API Integration",
    description:
      "Our SMM panel API runs on REST with JSON responses, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance all programmatically. Connect once and automate everything from a single integration.",
    icon: Gear,
    tint: "border-sky-400/30 bg-linear-to-br from-sky-400/20 to-transparent text-sky-400",
  },
  {
    title: "Mass Order",
    description:
      "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign, the more you save.",
    icon: FileText,
    tint: "border-accent/30 bg-linear-to-br from-accent/20 to-transparent text-accent",
  },
  {
    title: "Drip Feed System",
    description:
      "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
    icon: ArrowRotateRight,
    tint: "border-orange-500/30 bg-linear-to-br from-orange-500/20 to-transparent text-orange-400",
  },
];

export default function KeyFeatures() {
  return (
    <section
      aria-labelledby="features-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -bottom-48 -left-32 size-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -right-48 -top-32 size-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-275 px-6 py-20">
        <div
          aria-hidden="true"
          className="flex items-end justify-center gap-2 text-accent"
        >
          <Sparkle className="size-2 opacity-70" />
          <Sparkle className="size-3" />
          <Sparkle className="size-4" />
          <Sparkle className="size-3" />
          <Sparkle className="size-2 opacity-70" />
        </div>

        <div className="mt-4 text-center">
          <Chip
            className="border border-accent/40 bg-accent/10 text-accent"
            variant="tertiary"
          >
            Key Features
          </Chip>
        </div>

        <h2
          className="mt-4 text-balance text-center text-2xl font-semibold"
          id="features-heading"
        >
          Key Features of <span className="text-accent">Our SMM Panel</span>
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-white/60">
          From API integration to drip-feed control, every feature in our SMM
          panel is built to give resellers, creators, and agencies full control
          over how their orders run.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                className="gap-0 rounded-xl border border-accent/40 bg-ink-soft p-6 shadow-none"
                key={feature.title}
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-lg border ${feature.tint}`}
                >
                  <Icon className="size-6" />
                </span>

                <h3 className="mt-9 text-base font-semibold text-accent">
                  {feature.title}
                </h3>

                <p className="mt-2 text-xs text-white/60">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <Button
            aria-label="Previous feature"
            className="text-white/40"
            isIconOnly
            size="sm"
            variant="ghost"
          >
            <ChevronLeft />
          </Button>
          <span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-accent" />
          <Button
            aria-label="Next feature"
            isIconOnly
            size="sm"
            variant="ghost"
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
