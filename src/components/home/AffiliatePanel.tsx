"use client";

import type { ComponentProps, Ref } from "react";
import Image from "next/image";
import { Button, Chip } from "@heroui/react";
import { ArrowUpRight, Person } from "@gravity-ui/icons";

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

export default function AffiliatePanel() {
  return (
    <section
      aria-labelledby="affiliate-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-accent/15 to-transparent" />
        <div className="absolute right-0 top-0 h-2/3 w-2/3 bg-dot-grid opacity-50" />
        <div className="absolute -top-1/4 left-1/3 h-3/4 w-40 -rotate-12 rounded-full bg-linear-to-b from-white/5 to-transparent blur-2xl" />
        <div className="absolute -top-1/4 right-1/4 h-2/3 w-24 -rotate-12 rounded-full bg-linear-to-b from-white/5 to-transparent blur-2xl" />
        <div className="absolute -right-24 top-1/2 size-96 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-275 px-6 py-20">
        <div className="grid items-center gap-16 lg:grid-cols-2">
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
                Affiliate &amp; Child Panel
              </Chip>
            </div>

            <h2
              className="mt-4 text-2xl font-semibold"
              id="affiliate-heading"
            >
              <span className="block">Want To Earn Money With Affiliate</span>
              <span className="block text-accent">
                &amp; Child Panel In Bangladesh?
              </span>
            </h2>

            <p className="mt-4 max-w-md text-xs leading-relaxed text-white/60">
              If you&apos;re interested in partnering with our panel to earn
              through our Affiliate or Child Panel program, this is the perfect
              opportunity for you. We provide high profit margins, a private
              child panel setup, and a super easy earning system — even if you
              have no technical skills.
            </p>

            <p className="mt-3 max-w-md text-xs leading-relaxed text-white/60">
              Contact Us Now &amp; Start Earning Instantly, Limited Offer.
            </p>

            <Button
              className="mt-6 rounded-lg shadow-lg shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              render={linkRender("#signup")}
            >
              <Person />
              Sign Up for Free
            </Button>
          </div>

          <div className="relative mx-auto w-full max-w-xs">
            <div className="relative h-96 overflow-hidden rounded-2xl bg-linear-to-br from-orange-400 via-accent to-orange-600 shadow-2xl shadow-accent/30">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-orange-600/70 via-transparent to-transparent"
              />
              <Image
                alt="Smiling woman in an orange suit giving a double thumbs up"
                className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2"
                height={570}
                priority={false}
                sizes="(min-width: 1024px) 320px, 60vw"
                src="/affiliate-woman.png"
                width={320}
              />
            </div>

            <div
              aria-hidden="true"
              className="absolute -right-6 -top-8 size-28"
            >
              <svg
                className="absolute inset-0 size-full text-accent/70"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 112 112"
              >
                <path d="M56 22 26 84M56 22l30 62M26 84h60" />
              </svg>
              <span className="absolute left-1/2 top-0 flex size-10 -translate-x-1/2 items-center justify-center rounded-full border border-orange-300/60 bg-linear-to-br from-orange-400 to-orange-600 text-white shadow-lg shadow-accent/40">
                <Person className="size-5" />
              </span>
              <span className="absolute bottom-0 left-0 flex size-10 items-center justify-center rounded-full border border-orange-300/60 bg-linear-to-br from-orange-400 to-orange-600 text-white shadow-lg shadow-accent/40">
                <Person className="size-5" />
              </span>
              <span className="absolute bottom-0 right-0 flex size-10 items-center justify-center rounded-full border border-orange-300/60 bg-linear-to-br from-orange-400 to-orange-600 text-white shadow-lg shadow-accent/40">
                <Person className="size-5" />
              </span>
              <Sparkle className="absolute -left-2 top-8 size-3 text-accent" />
            </div>

            <div
              aria-hidden="true"
              className="absolute -bottom-8 -left-8 w-32 rounded-2xl border border-white/10 bg-ink-soft p-4 shadow-2xl shadow-black/60"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-14 items-center justify-center rounded-full border-4 border-white/10 bg-linear-to-br from-orange-400 via-red-500 to-red-700 shadow-inner">
                  <span className="size-3 rounded-full bg-white/50" />
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <span className="size-3 rounded-full bg-accent" />
                  <span className="size-3 rounded-full bg-red-500" />
                  <span className="size-3 rounded-full bg-yellow-400" />
                  <span className="size-3 rounded-full bg-emerald-400" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1.5">
                <span className="h-1.5 w-10 rounded-full bg-white/25" />
                <span className="h-1.5 w-4 rounded-full bg-white/10" />
              </div>
            </div>

            <Sparkle className="absolute -left-6 top-8 size-4 text-accent/80" />
            <Sparkle className="absolute -right-4 bottom-16 size-3 text-accent/70" />
          </div>
        </div>
      </div>
    </section>
  );
}
