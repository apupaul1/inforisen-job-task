"use client";

import type { ComponentProps, ComponentType, Ref, SVGProps } from "react";
import { Button, Card, Chip } from "@heroui/react";
import {
  ArrowUpRight,
  CircleDollar,
  CreditCard,
  Globe,
  MapPin,
  PersonPlus,
  Persons,
  Rocket,
  StarFill,
  Wallet,
} from "@gravity-ui/icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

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

const advantages: {
  title: string;
  description: string;
  icon: Icon;
  tint: string;
}[] = [
  {
    title: "High Quality Transparency",
    description:
      "Every order is processed through verified providers with live status updates. You see exactly what you pay for — no hidden fees, no fake engagement, and no surprise drops in delivery.",
    icon: StarFill,
    tint: "border-yellow-400/30 bg-linear-to-br from-yellow-400/20 to-transparent text-yellow-400",
  },
  {
    title: "Wide Range Of Services",
    description:
      "Over 4,000 services across Instagram, TikTok, YouTube, Facebook, X, Telegram, and more. Followers, likes, views, comments, and watch time all sit in one dashboard.",
    icon: Globe,
    tint: "border-sky-400/30 bg-linear-to-br from-sky-400/20 to-transparent text-sky-400",
  },
  {
    title: "High Quality Dedicated Support",
    description:
      "A real support team is available around the clock through live chat and tickets. Questions about pricing, delivery, or a stuck order are answered by people who know the panel, not bots.",
    icon: PersonPlus,
    tint: "border-violet-400/30 bg-linear-to-br from-violet-400/20 to-transparent text-violet-400",
  },
  {
    title: "Cost-Effective SMM Services",
    description:
      "Wholesale rates from day one, with no minimum deposit and no monthly fee. Resellers keep healthy margins, and bulk orders unlock even lower per-unit pricing.",
    icon: CircleDollar,
    tint: "border-emerald-400/30 bg-linear-to-br from-emerald-400/20 to-transparent text-emerald-400",
  },
  {
    title: "40+ methods Payment Service",
    description:
      "Top up with 40+ local and international methods, including bKash, Nagad, Rocket, Upay, DBBL, VISA, Mastercard, Amex, and crypto. Every transaction is verified instantly.",
    icon: CreditCard,
    tint: "border-accent/30 bg-linear-to-br from-accent/20 to-transparent text-accent",
  },
  {
    title: "Orders start in 1 minute",
    description:
      "Orders enter processing within 60 seconds of payment. Most services begin delivering right away, so campaigns never sit idle waiting for manual approval.",
    icon: Rocket,
    tint: "border-rose-400/30 bg-linear-to-br from-rose-400/20 to-transparent text-rose-400",
  },
  {
    title: "50k+ monthly orders & 10k+ users",
    description:
      "Thousands of resellers, agencies, and creators rely on the panel every month. That volume keeps providers competitive and keeps pricing among the lowest in the market.",
    icon: Persons,
    tint: "border-blue-400/30 bg-linear-to-br from-blue-400/20 to-transparent text-blue-400",
  },
  {
    title: "Refund Opportunity",
    description:
      "If an order cannot be completed or drops below the guaranteed count, the balance is refunded to your wallet automatically. No forms, no waiting, no arguments.",
    icon: Wallet,
    tint: "border-teal-400/30 bg-linear-to-br from-teal-400/20 to-transparent text-teal-400",
  },
  {
    title: "Country Specific Services",
    description:
      "Target audiences by country with geo-specific services for Bangladesh, India, Pakistan, the USA, the UK, and more. Reach the right market instead of paying for global traffic.",
    icon: MapPin,
    tint: "border-fuchsia-400/30 bg-linear-to-br from-fuchsia-400/20 to-transparent text-fuchsia-400",
  },
];

export default function Advantages() {
  return (
    <section
      aria-labelledby="advantages-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -bottom-48 -left-32 size-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-48 -right-32 size-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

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
            Advantages
          </Chip>
        </div>

        <h2
          className="mt-4 text-balance text-center text-2xl font-semibold"
          id="advantages-heading"
        >
          Advantages of Using Our{" "}
          <span className="text-accent">Top SMM Panel</span> Services
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-white/60">
          Transparent delivery, real human support, and wholesale pricing for
          resellers, agencies, and creators.
        </p>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((advantage) => {
            const Icon = advantage.icon;

            return (
              <Card
                className="gap-0 rounded-xl border border-accent/25 bg-ink-soft p-6 shadow-xl shadow-accent/10"
                key={advantage.title}
              >
                <span
                  className={`flex size-14 items-center justify-center rounded-lg border ${advantage.tint}`}
                >
                  <Icon className="size-7" />
                </span>

                <h3 className="mt-4 text-base font-semibold text-accent">
                  {advantage.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-white/60">
                  {advantage.description}
                </p>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            className="rounded-lg shadow-lg shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            render={linkRender("#services")}
          >
            See More
            <ArrowUpRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
