"use client";

import type { ComponentProps, Ref } from "react";
import Image from "next/image";
import { Button, Chip } from "@heroui/react";
import { ArrowUpRight } from "@gravity-ui/icons";
import Sparkle from "@/components/shared/Sparkle";
import TextStat from "@/components/shared/TextStat";
import PrimaryButton from "@/components/shared/PrimaryButton";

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
          <TextStat>Payment Methods</TextStat>
        </div>

        <h2
          className="mt-4 text-balance text-center text-2xl font-semibold"
          id="payments-heading"
        >
          <span className="block text-accent">
            10+ Payment Methods Available
          </span>
          <span className="block">For International User and Local Users</span>
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-center text-xs leading-relaxed text-white/60">
          Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket,
          Upay, DBBL, Tap, Islamic Wallet, CellFin, MTB, Citytouch, Dmoney,
          Mcash, DBH, Nexus and NagadPay — all accepted. Every transaction is
          verified through Pay Station and EPS gateways.
        </p>

        <div className="mt-8 flex justify-center">
          <PrimaryButton> Create An Account</PrimaryButton>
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
