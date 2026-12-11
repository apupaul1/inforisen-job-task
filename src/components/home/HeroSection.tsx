"use client";

import type { ComponentProps, Ref } from "react";
import Image from "next/image";
import { Button, Chip } from "@heroui/react";
import { LockFill, Person } from "@gravity-ui/icons";
import TextStat from "@/components/shared/TextStat";

export default function HeroSection() {
  return (
    <section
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
        loading="eager"
      />
      <div className="relative z-10 mx-auto grid w-full max-w-275 gap-10 px-6 py-10 lg:grid-cols-9 lg:items-center">
        <div className="lg:col-span-4">
          <TextStat> World's #1 SMM Panel</TextStat>

          <h2
            className="mt-4 text-3xl font-semibold leading-snug font-mono "
            id="footer-heading"
          >
            <span className="block">World&apos;s Best and</span>
            <span className="block text-accent">Cheapest SMM Panel</span>
            <span className="block">Services Provider</span>
          </h2>

          <p className="mt-3 max-w-md text-sm font-medium leading-relaxed text-[#D2D2D2]">
            4,562+ services across 12 platforms. 2.4M+ orders delivered.
            Starting at $0.01/1K. Orders begin in 1 minute.
          </p>
          <p className="mt-2 text-sm font-medium leading-relaxed text-[#D2D2D2]">
            Special Offer: Deposit $100 and get a 5% Bonus instantly.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 font-sans">
            <Button className="bg-[url('/btn-bg.png')] bg-cover bg-center bg-no-repeat rounded-lg shadow-lg shadow-accent/40 px-10 border border-white/70">
              <LockFill />
              Sign In
            </Button>
            <Button
              className="bg-[url('/btn-bg.png')] bg-cover bg-center bg-no-repeat rounded-lg border-[#FDF5A6]
              bg-black"
              variant="outline"
            >
              Create An Account
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:col-span-5 lg:max-w-none">
          <Image
            alt="Smiling consultant giving a thumbs up beside growth charts, the Inforisen brand bar, and social media icons"
            className="h-auto w-full"
            height={754}
            quality={95}
            sizes="(min-width: 1024px) 40vw, 90vw"
            src="/Hero-Image.png"
            width={730}
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
