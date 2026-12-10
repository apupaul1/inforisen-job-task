"use client";

import type { ComponentProps, Ref } from "react";
import Image from "next/image";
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

export default function PaymentMethods() {
  return (
    <section
      aria-labelledby="payments-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 size-96 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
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
            Payment Methods
          </Chip>
        </div>

        <h2
          className="mt-4 text-balance text-center text-2xl font-semibold"
          id="payments-heading"
        >
          <span className="block text-accent">10+ Payment Methods Available</span>
          <span className="block">For International User and Local Users</span>
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-center text-xs leading-relaxed text-white/60">
          Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket,
          Upay, DBBL, Tap, Islamic Wallet, CellFin, MTB, Citytouch, Dmoney,
          Mcash, DBH, Nexus and NagadPay — all accepted. Every transaction is
          verified through Pay Station and EPS gateways.
        </p>

        <div className="mt-8 flex justify-center">
          <Button
            className="rounded-lg shadow-lg shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            render={linkRender("#signup")}
          >
            Create An Account
            <ArrowUpRight />
          </Button>
        </div>

        <Image
          alt="Accepted payment methods: American Express, Mastercard, NexusPay, VISA, DBBL, Nagad, UnionPay and Upay"
          className="mx-auto mt-12 w-full"
          height={550}
          quality={95}
          sizes="(min-width: 1024px) 1100px, 100vw"
          src="/div.c-PJLV.png"
          width={1400}
        />
      </div>
    </section>
  );
}
