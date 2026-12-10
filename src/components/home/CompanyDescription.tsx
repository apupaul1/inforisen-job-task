"use client";

import type { ComponentProps, ComponentType, Ref, SVGProps } from "react";
import { Button, Card, Chip } from "@heroui/react";
import {
  ArrowUpRight,
  Box,
  CrownDiamond,
  FileCheck,
  Person,
  Persons,
  TargetDart,
  Ticket,
} from "@gravity-ui/icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const stats: {
  label: string;
  value: string;
  icon: Icon;
  glow: "left" | "right";
}[] = [
  {
    label: "Total Active Users",
    value: "13,485",
    icon: Persons,
    glow: "left",
  },
  {
    label: "Total Services",
    value: "4,298",
    icon: TargetDart,
    glow: "right",
  },
  {
    label: "Total Users",
    value: "13,590",
    icon: Person,
    glow: "right",
  },
  {
    label: "Total Orders",
    value: "13,90,199",
    icon: FileCheck,
    glow: "right",
  },
  {
    label: "Total Completed Orders",
    value: "11,09,869",
    icon: Box,
    glow: "left",
  },
  {
    label: "Total Ticket",
    value: "10,561",
    icon: Ticket,
    glow: "right",
  },
];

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

function linkRender(href: string) {
  function AnchorLink({ className, children, ref }: ComponentProps<"button">) {
    return (
      <a
        className={className}
        href={href}
        ref={ref as unknown as Ref<HTMLAnchorElement>}
      >
        {children}
      </a>
    );
  }

  return AnchorLink;
}

export default function CompanyDescription() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate min-h-svh overflow-hidden bg-ink font-display text-white"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-64 top-1/2 size-80 -translate-y-1/2 rounded-full bg-accent/30 blur-2xl" />
        <div className="absolute -right-64 top-1/2 size-80 -translate-y-1/2 rounded-full bg-accent/30 blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* Decorative sparkles */}
      <Sparkle className="absolute left-1/4 top-6 z-10 hidden size-3 text-accent sm:block" />
      <Sparkle className="absolute left-1/2 top-4 z-10 hidden size-2 text-accent/70 sm:block" />
      <Sparkle className="absolute right-8 top-8 z-10 size-2.5 text-accent/60" />
      <Sparkle className="absolute left-8 top-1/3 z-10 hidden size-3 text-accent/60 lg:block" />
      <Sparkle className="absolute left-1/3 top-1/3 z-0 hidden size-10 text-accent/90 lg:block" />

      <div className="relative z-10 mx-auto w-full max-w-275 px-6 pb-20 pt-14 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Chip
              className="border border-white/15 bg-white/5 text-white/80"
              variant="tertiary"
            >
              <CrownDiamond className="size-3 text-accent" />
              <Chip.Label>Global Leader in SMM</Chip.Label>
            </Chip>

            <h1
              className="mt-4 text-3xl font-semibold leading-tight text-accent"
              id="hero-heading"
            >
              #1 Global Growth Platform
            </h1>

            <p className="mt-3 max-w-xl text-xl font-light leading-snug tracking-wide sm:text-2xl lg:text-3xl">
              <span className="block">Join us today, and let&apos;s take</span>
              <span className="block">your social media expertise</span>
              <span className="block">to the next level!</span>
            </p>
          </div>

          <div className="lg:col-span-2 lg:pt-2">
            <p className="max-w-md text-xs font-light leading-relaxed text-white/60">
              We started as a wholesale SMM panel built for resellers. We grew
              into a platform trusted by creators, agencies, and brands across
              20+ countries, with one dashboard, fast delivery, and pricing that
              actually leaves room for profit.
            </p>

            <Button
              className="mt-5 rounded-lg shadow-lg shadow-accent/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              render={linkRender("#contact")}
            >
              Get in Touch
              <ArrowUpRight />
            </Button>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-14">
          {stats.map(({ label, value, icon: Icon, glow }, index) => (
            <Card
              className={`relative min-h-28 overflow-hidden rounded-xl border border-white/10 bg-ink-soft shadow-none transition-colors hover:border-accent/30 ${
                index === 4
                  ? "lg:col-start-2 lg:row-start-2"
                  : index === 5
                    ? "lg:col-start-3 lg:row-start-2"
                    : ""
              }`}
              key={label}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-10 size-24 rounded-full bg-accent/25 blur-2xl ${
                  glow === "left" ? "-left-10" : "-right-10"
                }`}
              />
              <Card.Content className="relative flex items-center">
                <Icon className="size-6 text-accent" />
                <p className="mt-4 text-xs leading-none text-white/50">
                  {label}
                </p>
                <p className="mt-1 text-lg font-medium leading-none">{value}</p>
              </Card.Content>
            </Card>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Button
            className="rounded-lg shadow-lg shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            render={linkRender("#pricing")}
          >
            Starting Prices
            <ArrowUpRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
