"use client";

import type { ComponentProps, Ref } from "react";
import { Button, Chip } from "@heroui/react";
import { ArrowUpRight } from "@gravity-ui/icons";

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

export default function StorySection() {
  return (
    <section
      aria-labelledby="story-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -left-40 -top-24 size-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -right-32 top-1/2 size-96 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-275 px-6 py-14">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div
              aria-hidden="true"
              className="flex items-end gap-2 text-accent"
            >
              <Sparkle className="size-2 opacity-70" />
              <Sparkle className="size-3" />
              <Sparkle className="size-4" />
              <Sparkle className="size-3" />
              <Sparkle className="size-2 opacity-70" />
            </div>

            <div className="mt-4">
              <Chip
                className="border border-accent/40 bg-accent/10 text-accent"
                variant="tertiary"
              >
                Our Story
              </Chip>
            </div>

            <h2
              className="mt-4 text-2xl font-semibold"
              id="story-heading"
            >
              The Story Behind <span className="text-accent">Inforisen</span>
            </h2>

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/60">
              We started in 2019 as a small wholesale SMM panel built for
              resellers who needed reliable delivery and honest pricing. Since
              then we have grown into a platform trusted by creators, agencies,
              and brands across 20+ countries — one dashboard, fast delivery,
              and margins that leave room for profit.
            </p>

            <Button
              className="mt-6 rounded-lg shadow-lg shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              render={linkRender("#about")}
            >
              More About Us
              <ArrowUpRight />
            </Button>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-full bg-accent/20 blur-3xl"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-accent/10"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-full border border-dashed border-accent/20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full border border-accent/20"
            />

            <div className="absolute inset-6 flex items-center justify-center rounded-full bg-linear-to-br from-orange-400 via-accent to-orange-600 shadow-2xl shadow-accent/40">
              <div className="flex size-full items-center justify-center rounded-full border border-white/25">
                <div className="flex size-4/5 items-center justify-center rounded-full border border-white/20 bg-linear-to-br from-orange-500 to-orange-700">
                  <span className="text-8xl font-bold leading-none text-white/95">
                    ₿
                  </span>
                </div>
              </div>
            </div>

            <svg
              aria-hidden="true"
              className="absolute -right-10 -top-6 size-24 text-accent/50"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              viewBox="0 0 120 120"
            >
              <path d="M100 16c-30 2-54 22-54 46 0 18 16 28 30 20 12-7 10-26-6-30C42 46 18 66 10 96" />
            </svg>

            <svg
              aria-hidden="true"
              className="absolute -bottom-8 -left-10 size-24 text-accent/50"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              viewBox="0 0 120 120"
            >
              <path d="M20 104c30-2 54-22 54-46 0-18-16-28-30-20-12 7-10 26 6 30 28 6 52-14 60-44" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
