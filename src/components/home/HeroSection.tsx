"use client";

import type { ComponentProps, Ref } from "react";
import Image from "next/image";
import { Button, Chip } from "@heroui/react";
import { Person } from "@gravity-ui/icons";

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

export default function HeroSection() {
  return (
    <footer
      aria-labelledby="footer-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="object-cover object-center"
        fill
        quality={90}
        sizes="100vw"
        src="/bg.png"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-ink via-ink/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-ink to-transparent"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-275 gap-10 px-6 py-16 lg:grid-cols-5 lg:items-center lg:py-24">
        <div className="lg:col-span-3">
          <Chip
            className="border border-white/15 bg-white/5 text-white/80 uppercase"
            variant="tertiary"
          >
            World&apos;s #1 SMM Panel
          </Chip>

          <h2
            className="mt-4 text-3xl font-semibold leading-snug"
            id="footer-heading"
          >
            <span className="block">World&apos;s Best and</span>
            <span className="block text-accent">Cheapest SMM Panel</span>
            <span className="block">Services Provider</span>
          </h2>

          <p className="mt-3 max-w-md text-xs font-light leading-relaxed text-white/60">
            4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting
            at $0.01/1K. Orders begin in 1 minute.
          </p>
          <p className="mt-2 text-xs font-light leading-relaxed text-white/75">
            Special Offer: Deposit $100 and get a 5% Bonus instantly.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              className="rounded-lg shadow-lg shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              render={linkRender("#signin")}
            >
              <Person />
              Sign In
            </Button>
            <Button
              className="rounded-lg border-white/20 bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              render={linkRender("#signup")}
              variant="outline"
            >
              Create An Account
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:col-span-2 lg:max-w-none">
          <Image
            alt="Smiling consultant giving a thumbs up beside growth charts, the Inforisen brand bar, and social media icons"
            className="h-auto w-full"
            height={754}
            quality={95}
            sizes="(min-width: 1024px) 40vw, 90vw"
            src="/Hero-Image.png"
            width={730}
          />
        </div>
      </div>
    </footer>
  );
}
