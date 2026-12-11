"use client";

import type { ComponentProps, Ref } from "react";
import { Button, Chip } from "@heroui/react";
import { ArrowUpRight } from "@gravity-ui/icons";
import Sparkle from "@/components/shared/Sparkle";
import TextStat from "@/components/shared/TextStat";

export default function StorySection() {
  return (
    <section
      aria-labelledby="story-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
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
              <TextStat>SMM Panel Services Provider</TextStat>
            </div>

            <h2 className="mt-4 text-2xl font-semibold font-mono">
              The Story Behind <span className="text-accent">Inforisen</span>
            </h2>

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/60">
              We started in 2019 as a small wholesale SMM panel built for
              resellers who needed reliable delivery and honest pricing. Since
              then we have grown into a platform trusted by creators, agencies,
              and brands across 20+ countries — one dashboard, fast delivery,
              and margins that leave room for profit.
            </p>

            <Button className="mt-6 rounded-lg shadow-lg shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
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
              className="absolute inset-10 rounded-full border border-[#FE651180]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full border border-[#FE651180]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-18 rounded-full border border-[#FE651180]"
            />

            <div className="absolute inset-20 flex items-center justify-center rounded-full ">
              <div className="flex size-full items-center justify-center rounded-full ">
                <div className="flex size-4/5 items-center justify-center rounded-full bg-[#FE711F]">
                  <span className="text-[130px] font-bold leading-none text-white/95 rotate-20">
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
