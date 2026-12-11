"use client";

import type { ComponentProps, Ref } from "react";
import Image from "next/image";
import { Button, Card, Chip } from "@heroui/react";
import { ArrowUpRight, PersonPlus } from "@gravity-ui/icons";
import Sparkle from "@/components/shared/Sparkle";

const steps = [
  {
    numeral: "I",
    title: "Sign Up",
    description:
      "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    cta: "Sign Up Now",
    href: "#signup",
    featured: true,
  },
  {
    numeral: "II",
    title: "Add Funds",
    description:
      "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    cta: "Check Payment Methods",
    href: "#payments",
    featured: false,
  },
  {
    numeral: "III",
    title: "Browse Our Services",
    description:
      "4,562+ services across 12 platforms — find the right service for your campaign.",
    cta: "Check Our Service",
    href: "#services",
    featured: false,
  },
  {
    numeral: "IV",
    title: "Place Your Order",
    description:
      "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    cta: "Sign Up Now",
    href: "#signup",
    featured: false,
  },
  {
    numeral: "V",
    title: "Get Result",
    description:
      "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    cta: "Sign Up Now",
    href: "#signup",
    featured: false,
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="object-cover object-center opacity-60"
        fill
        loading="eager"
        quality={90}
        sizes="100vw"
        src="/World Map.png"
      />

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
            How does SMM Panel Work?
          </Chip>
        </div>

        <h2
          className="mt-4 text-balance text-center text-2xl font-semibold"
          id="how-it-works-heading"
        >
          Want To Start Placing Orders On Our Panel?{" "}
          <span className="block text-accent">Follow These Easy Steps.</span>
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {steps.map((step) => (
            <Card
              className="gap-4 rounded-xl border border-white/10 bg-white/5 bg-dot-grid p-6 shadow-none"
              key={step.numeral}
            >
              <div className="flex items-center gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-accent text-xs font-semibold text-white">
                  {step.numeral}
                </span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
              </div>

              <p className="text-sm leading-relaxed text-white/60">
                {step.description}
              </p>

              {step.featured ? (
                <Button
                  className="mt-auto w-fit rounded-lg text-xs shadow-lg shadow-accent/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  size="sm"
                >
                  <PersonPlus />
                  {step.cta}
                </Button>
              ) : (
                <Button
                  className="mt-auto w-fit rounded-lg border-accent/60 text-xs text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  size="sm"
                  variant="outline"
                >
                  {step.cta}
                </Button>
              )}
            </Card>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            className="rounded-lg shadow-lg shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Get Started
            <ArrowUpRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
