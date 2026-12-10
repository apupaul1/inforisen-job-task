"use client";

import type { ComponentProps, ComponentType, Ref, SVGProps } from "react";
import { useState } from "react";
import Image from "next/image";
import { Button, Card, Chip, Separator, ToggleButton } from "@heroui/react";
import {
  ArrowUpRight,
  Camera,
  ChartLineArrowUp,
  Cloud,
  Comments,
  Hashtag,
  LogoFacebook,
  LogoLinkedin,
  LogoTelegram,
  MusicNote,
  PlayFill,
  ShoppingBag,
  Xmark,
} from "@gravity-ui/icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

type Platform = {
  name: string;
  icon: Icon;
  color: string;
  copy: string;
};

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

const copyFor = (name: string) =>
  `Use our ${name} SMM panel to extend your reach and drive meaningful engagement. Choose a reputable and trustworthy provider that prioritizes security and follows best practices to keep your accounts safe.`;

const platforms: Platform[] = [
  {
    name: "Facebook",
    icon: LogoFacebook,
    color: "bg-blue-600",
    copy: "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
  },
  {
    name: "Instagram",
    icon: Camera,
    color: "bg-pink-600",
    copy: copyFor("Instagram"),
  },
  {
    name: "YouTube",
    icon: PlayFill,
    color: "bg-red-600",
    copy: copyFor("YouTube"),
  },
  {
    name: "LinkedIn",
    icon: LogoLinkedin,
    color: "bg-sky-700",
    copy: copyFor("LinkedIn"),
  },
  {
    name: "X (Twitter)",
    icon: Xmark,
    color: "bg-neutral-800",
    copy: copyFor("X (Twitter)"),
  },
  {
    name: "TikTok",
    icon: MusicNote,
    color: "bg-neutral-950",
    copy: copyFor("TikTok"),
  },
  {
    name: "Telegram",
    icon: LogoTelegram,
    color: "bg-sky-500",
    copy: copyFor("Telegram"),
  },
  {
    name: "Spotify",
    icon: MusicNote,
    color: "bg-green-500",
    copy: copyFor("Spotify"),
  },
  {
    name: "Sound Cloud",
    icon: Cloud,
    color: "bg-orange-500",
    copy: copyFor("Sound Cloud"),
  },
  {
    name: "Threads",
    icon: Hashtag,
    color: "bg-neutral-800",
    copy: copyFor("Threads"),
  },
  {
    name: "Discord",
    icon: Comments,
    color: "bg-indigo-500",
    copy: copyFor("Discord"),
  },
  {
    name: "Traffic",
    icon: ChartLineArrowUp,
    color: "bg-blue-500",
    copy: copyFor("Traffic"),
  },
  {
    name: "Shopee",
    icon: ShoppingBag,
    color: "bg-orange-600",
    copy: copyFor("Shopee"),
  },
];

export default function Services() {
  const [selected, setSelected] = useState("Facebook");

  const active =
    platforms.find((platform) => platform.name === selected) ?? platforms[0];
  const ActiveIcon = active.icon;

  return (
    <section
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      {/* Floral pattern background */}
      <Image
        alt=""
        aria-hidden="true"
        className="object-cover object-center"
        fill
        quality={90}
        sizes="100vw"
        src="/Vector 2.png"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/90" />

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
            className="border border-accent/40 bg-accent/10 text-accent uppercase"
            variant="tertiary"
          >
            SMM Panel Services
          </Chip>
        </div>

        <h2
          className="mt-4 text-balance text-center text-2xl font-semibold lg:text-3xl"
          id="services-heading"
        >
          Our Affordable <span className="text-accent">SMM Panel Services</span>{" "}
          For Your Brand Success
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-white/60">
          Our social media marketing panel services cover every major platform
          at prices starting at $0.01. Resellers, creators, and businesses use
          our panel to grow their follower base, increase engagement, and drive
          conversions without overspending on social media marketing.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            const isActive = platform.name === active.name;

            return (
              <ToggleButton
                className={`h-9 justify-start gap-2 rounded-lg border px-3 text-xs font-medium ${
                  isActive
                    ? "border-accent bg-accent text-white shadow-md shadow-accent/40"
                    : "border-white/10 bg-white/5 text-white/80"
                }`}
                isSelected={isActive}
                key={platform.name}
                onChange={() => setSelected(platform.name)}
                size="sm"
                variant="ghost"
              >
                <span
                  className={`flex size-5 shrink-0 items-center justify-center rounded-full ${platform.color}`}
                >
                  <Icon className="mx-0 my-0 size-3 text-white" />
                </span>
                {platform.name}
              </ToggleButton>
            );
          })}
        </div>

        <Card className="mt-10 overflow-hidden rounded-xl border border-accent/50 bg-ink-soft p-0 shadow-none">
          <div className="grid lg:grid-cols-2">
            <div className="relative h-72 lg:h-96">
              <Image
                alt="SMM panel growth illustration"
                className="object-contain object-center lg:object-right"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                src="/best-smm-panel-for-facebook.png"
              />
            </div>

            <div className="flex flex-col justify-center p-6 lg:p-10">
              <div className="flex items-center gap-2">
                <span
                  className={`flex size-6 items-center justify-center rounded-full ${active.color}`}
                >
                  <ActiveIcon className="mx-0 my-0 size-4 text-white" />
                </span>
                <h3 className="text-xl font-semibold text-accent lg:text-2xl">
                  Best SMM Panel for {active.name}
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white/60">
                {active.copy}
              </p>
              <Button
                className="mt-6 w-fit rounded-lg shadow-lg shadow-accent/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                render={linkRender("#services")}
              >
                Our {active.name} Service
                <ArrowUpRight />
              </Button>
            </div>
          </div>
        </Card>

        <div className="mt-10 flex justify-center">
          <Button
            className="rounded-lg shadow-lg shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            render={linkRender("#pricing")}
          >
            View More Services &amp; Prices
            <ArrowUpRight />
          </Button>
        </div>

        <Separator className="mt-12 bg-white/10" />
      </div>
    </section>
  );
}
