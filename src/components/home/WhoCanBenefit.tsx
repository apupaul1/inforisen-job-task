"use client";

import { useState } from "react";
import type { ComponentProps, Ref } from "react";
import { Button, Chip } from "@heroui/react";
import { ArrowUpRight, Minus, Plus } from "@gravity-ui/icons";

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

const audiences = [
  {
    id: "agencies",
    title: "Digital Marketing Agencies",
    description:
      "Managing campaigns for multiple clients means bulk orders across different platforms. Load funds once, send batch orders, and route every deliverable to the right client. The panel works alongside your workflow with full API integration, mass ordering, and wholesale pricing, so every order is processed from a single dashboard without manual entry, no hidden fees, and better profit margin.",
  },
  {
    id: "ecommerce",
    title: "E-Commerce & Local Businesses",
    description:
      "Build social proof for product pages and local listings with followers, likes, and engagement that make new visitors trust your store before they buy.",
  },
  {
    id: "creators",
    title: "Influencers & Content Creators",
    description:
      "Grow reach and engagement on every post. Keep momentum between uploads with scheduled delivery and audience-targeted services that match your niche.",
  },
  {
    id: "artists",
    title: "Musicians & Artists",
    description:
      "Push new releases with plays, subscribers, and comments across YouTube, Spotify, and social platforms, so the algorithm keeps your track in front of listeners.",
  },
  {
    id: "startups",
    title: "Startups & New Brands",
    description:
      "Launch with credibility from day one. Build a baseline of followers and engagement while you focus the rest of your budget on product and paid acquisition.",
  },
  {
    id: "nonprofits",
    title: "Non-Profits & Event Organisers",
    description:
      "Promote campaigns and events with geo-targeted reach, so the right local audience sees your cause, ticket link, or sign-up page.",
  },
];

export default function WhoCanBenefit() {
  const [active, setActive] = useState("agencies");

  return (
    <section
      aria-labelledby="benefit-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full text-accent/20"
        fill="none"
        preserveAspectRatio="none"
        stroke="currentColor"
        strokeWidth="1"
        viewBox="0 0 1440 720"
      >
        <ellipse cx="180" cy="-260" rx="460" ry="430" />
        <ellipse cx="180" cy="-260" rx="580" ry="540" />
        <ellipse cx="180" cy="-260" rx="700" ry="650" />
        <ellipse cx="180" cy="-260" rx="820" ry="760" />
        <ellipse cx="180" cy="-260" rx="940" ry="870" />
        <ellipse cx="180" cy="-260" rx="1060" ry="980" />
        <ellipse cx="180" cy="-260" rx="1180" ry="1090" />
        <ellipse cx="180" cy="-260" rx="1300" ry="1200" />
        <ellipse cx="180" cy="-260" rx="1420" ry="1310" />
        <ellipse cx="180" cy="-260" rx="1540" ry="1420" />
        <ellipse cx="180" cy="-260" rx="1660" ry="1530" />
        <ellipse cx="180" cy="-260" rx="1780" ry="1640" />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 size-96 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-275 px-6 py-20">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:mt-1">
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
                Who can benefit
              </Chip>
            </div>

            <h2
              className="mt-4 text-2xl font-semibold"
              id="benefit-heading"
            >
              <span className="block">Who Can Benefit From</span>
              <span className="block text-accent">Our SMM Services?</span>
            </h2>

            <p className="mt-4 max-w-md text-xs leading-relaxed text-white/60">
              From small studios to large agencies, our panel serves anyone who
              needs reliable social growth at a price that makes sense for their
              budget.
            </p>

            <Button
              className="mt-6 rounded-lg shadow-lg shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              render={linkRender("#signup")}
            >
              Start Now
              <ArrowUpRight />
            </Button>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-6 lg:col-start-7">
            {audiences.map((audience) => {
              const isActive = active === audience.id;

              return (
                <div
                  className={`rounded-xl transition-colors ${
                    isActive
                      ? "bg-linear-to-br from-accent to-orange-500"
                      : "bg-ink-soft"
                  }`}
                  key={audience.id}
                >
                  <button
                    aria-controls={`benefit-${audience.id}`}
                    aria-expanded={isActive}
                    className="flex w-full items-center justify-between gap-4 px-5 py-2.5 text-left"
                    onClick={() => setActive(isActive ? "" : audience.id)}
                    type="button"
                  >
                    <span
                      className={`text-sm font-semibold ${
                        isActive ? "text-orange-950" : "text-white"
                      }`}
                    >
                      {audience.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex size-6 shrink-0 items-center justify-center rounded-md ${
                        isActive
                          ? "bg-white text-accent"
                          : "bg-accent text-white"
                      }`}
                    >
                      {isActive ? (
                        <Minus className="size-3.5" />
                      ) : (
                        <Plus className="size-3.5" />
                      )}
                    </span>
                  </button>

                  {isActive && (
                    <p
                      className="px-5 pb-5 text-xs leading-relaxed text-orange-950/80"
                      id={`benefit-${audience.id}`}
                    >
                      {audience.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
