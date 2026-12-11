"use client";

import { useState } from "react";
import type { ComponentProps, Ref } from "react";
import { Button, Chip } from "@heroui/react";
import { ArrowUpRight, Minus, Plus } from "@gravity-ui/icons";
import Image from "next/image";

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
      <a className={className} href={href} ref={ref as unknown as Ref<HTMLAnchorElement>}>
        {children}
      </a>
    );
  }

  return AnchorLink;
}

const faqs = [
  {
    question: "What is an SMM panel?",
    answer:
      "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence fast and at lower cost than traditional marketing.",
  },
  {
    question: "Is my account safe? Do you need my password?",
    answer:
      "Your account stays completely safe. We never ask for your password or login details — every service is delivered using public links and targeted engagement only.",
  },
  {
    question: "How fast does delivery start?",
    answer:
      "Most orders enter processing within 60 seconds of payment. Delivery speed depends on the service you choose, and you can track live progress from your dashboard.",
  },
  {
    question: "Do you offer refills?",
    answer:
      "Yes. Selected services include automatic refills if engagement drops within the guarantee period. You can request a refill from your order history at no extra cost.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "If an order cannot be completed or falls below the guaranteed count, the remaining balance is refunded to your wallet automatically — no forms and no waiting.",
  },
  {
    question: "What is drip feed delivery?",
    answer:
      "Drip feed spreads your order gradually over a chosen period instead of delivering everything at once. It keeps growth steady and looks more natural to your audience.",
  },
  {
    question: "What is the minimum order?",
    answer:
      "Minimum order sizes vary by service. Most start from just a few hundred units, so you can test a campaign with a small budget before scaling up.",
  },
];

export default function Faq() {
  const [expanded, setExpanded] = useState<string | null>("0");

  return (
    <section
      aria-labelledby="faq-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="object-cover object-center"
        fill
        sizes="100vw"
        src="/moon-man.png"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-black/60 via-black/50 to-black/60"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid items-start gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <div
              aria-hidden="true"
              className="flex items-end gap-2 text-white"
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
                Frequently Asked Question
              </Chip>
            </div>

            <h2
              className="mt-4 text-xl font-semibold lg:text-2xl"
              id="faq-heading"
            >
              <span className="block">Most Asked Questions</span>
              <span className="block text-accent">On Our SMM Panel</span>
            </h2>

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/60">
              See our replies to some of the most asked questions about SMM
              panels.
            </p>

            <Button
              className="mt-6 rounded-lg shadow-lg shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              render={linkRender("#contact")}
            >
              Contact Us
              <ArrowUpRight />
            </Button>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            {faqs.map((faq, index) => {
              const isExpanded = expanded === String(index);

              return (
                <div
                  className={
                    isExpanded
                      ? "rounded-lg bg-linear-to-br from-orange-500 to-orange-600 p-5 shadow-lg shadow-orange-950/40"
                      : "border-b border-accent/50"
                  }
                  key={faq.question}
                >
                  <button
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between gap-4 py-3 text-left text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    onClick={() => setExpanded(isExpanded ? null : String(index))}
                    type="button"
                  >
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className={`flex size-6 shrink-0 items-center justify-center rounded ${
                        isExpanded ? "bg-white text-accent" : "bg-accent text-white"
                      }`}
                    >
                      {isExpanded ? (
                        <Minus className="size-4" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </span>
                  </button>

                  {isExpanded && (
                    <p className="mt-2 text-xs leading-relaxed text-white/90">
                      {faq.answer}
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
