"use client";

import { useState } from "react";
import type { CSSProperties, KeyboardEvent, MouseEvent } from "react";
import { Chip } from "@heroui/react";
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

type Testimonial = {
  id: number;
  name: string;
  role: string;
  avatar: string;
};

const quote =
  "I've been using Inforsen SMM panel services for a few months now and I must say, the results have been nothing short of amazing! My followers has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such an amazing result";

const testimonials: Testimonial[] = [
  { id: 0, name: "Emily", role: "Social Media Influencer", avatar: "/avatar-emily.svg" },
  { id: 1, name: "Zin Min Khant", role: "Business Owner", avatar: "/avatar-zin.svg" },
  { id: 2, name: "Emily", role: "Social Media Influencer", avatar: "/avatar-emily.svg" },
  { id: 3, name: "Zin Min Khant", role: "Business Owner", avatar: "/avatar-zin.svg" },
  { id: 4, name: "Emily", role: "Social Media Influencer", avatar: "/avatar-emily.svg" },
  { id: 5, name: "Zin Min Khant", role: "Business Owner", avatar: "/avatar-zin.svg" },
  { id: 6, name: "Emily", role: "Social Media Influencer", avatar: "/avatar-emily.svg" },
  { id: 7, name: "Zin Min Khant", role: "Business Owner", avatar: "/avatar-zin.svg" },
  { id: 8, name: "Emily", role: "Social Media Influencer", avatar: "/avatar-emily.svg" },
  { id: 9, name: "Zin Min Khant", role: "Business Owner", avatar: "/avatar-zin.svg" },
];

const maxIndex = testimonials.length - 2;
const tickCount = testimonials.length - 1;

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(3);

  const progress = (activeIndex / maxIndex) * 100;

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((value) => Math.min(value + 1, maxIndex));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((value) => Math.max(value - 1, 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(maxIndex);
    }
  }

  function handleTrackClick(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    setActiveIndex(Math.round(ratio * maxIndex));
  }

  return (
    <section
      aria-labelledby="testimonial-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-accent/8 to-transparent" />
        <div className="absolute left-1/2 top-1/3 size-96 -translate-x-1/2 rounded-full bg-accent/8 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-275 px-6 py-16">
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
            Testimonial
          </Chip>
        </div>

        <h2
          className="mt-4 text-balance text-center text-2xl font-semibold"
          id="testimonial-heading"
        >
          <span className="block">Client feedback on our</span>
          <span className="block text-accent">Cheap SMM Panel Services</span>
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-center text-[11px] leading-relaxed text-white/45">
          Nothing speaks louder than the voices of satisfied customers. At
          Inforsen, we pride ourselves on the positive impacts we&apos;ve made on
          clients.
        </p>

        <div
          className="relative mt-12 overflow-hidden"
          style={
            {
              "--card-w": "clamp(230px, 26vw, 270px)",
            } as CSSProperties
          }
        >
          <div
            className="ml-[50%] flex w-max gap-4"
            style={{
              transform: `translateX(calc(-1 * (var(--card-w) + 8px) - ${activeIndex} * (var(--card-w) + 16px)))`,
              transition: "transform 500ms ease",
            }}
          >
            {testimonials.map((testimonial, index) => {
              const isActive = index === activeIndex || index === activeIndex + 1;

              return (
                <div
                  className="relative shrink-0"
                  key={testimonial.id}
                  style={{ width: "var(--card-w)" }}
                >
                  <article
                    className={`relative rounded-xl border p-4 pb-6 transition-all duration-500 ${
                      isActive
                        ? "border-accent bg-ink-soft shadow-lg shadow-accent/10 opacity-100"
                        : "border-white/5 bg-ink-soft/60 opacity-40"
                    }`}
                  >
                    <div
                      aria-label="Rated 5 out of 5 stars"
                      className={`flex gap-0.5 text-[10px] ${
                        isActive ? "text-white" : "text-white/60"
                      }`}
                      role="img"
                    >
                      {Array.from({ length: 5 }, (_, star) => (
                        <span aria-hidden="true" key={star}>
                          ★
                        </span>
                      ))}
                    </div>

                    <p className="mt-3 text-[11px] leading-[1.7] text-white/45">
                      {quote}
                    </p>

                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-2 left-1/2 z-10 size-4 -translate-x-1/2 rotate-45 border-b border-r ${
                        isActive
                          ? "border-accent bg-ink-soft"
                          : "border-white/5 bg-ink-soft/60"
                      }`}
                    />
                  </article>

                  <div
                    className={`mt-8 flex flex-col items-center text-center transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-40"
                    }`}
                  >
                    <span className="rounded-full border border-accent/50 p-0.5">
                      <Image
                        alt={`Portrait of ${testimonial.name}`}
                        className="size-10 rounded-full object-cover"
                        height={40}
                        src={testimonial.avatar}
                        width={40}
                      />
                    </span>
                    <p className="mt-2 text-[11px] font-semibold text-accent">
                      {testimonial.name}
                    </p>
                    <p className="mt-1 text-[10px] text-white/45">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-187.5 px-1">
          <div
            aria-label="Testimonial carousel position"
            aria-valuemax={maxIndex}
            aria-valuemin={0}
            aria-valuenow={activeIndex}
            className="relative flex h-5 cursor-pointer items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            onClick={handleTrackClick}
            onKeyDown={handleKeyDown}
            role="slider"
            tabIndex={0}
          >
            <div className="relative h-0.75 w-full rounded-full bg-white/10">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-emerald-400 via-yellow-400 to-accent"
                style={{ width: `${progress}%`, transition: "width 500ms ease" }}
              />

              {Array.from({ length: tickCount }, (_, tick) => (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 h-3 w-px -translate-y-1/2 bg-white/20"
                  key={tick}
                  style={{ left: `${(tick / (tickCount - 1)) * 100}%` }}
                />
              ))}

              <span
                aria-hidden="true"
                className="absolute top-1/2 z-10 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent bg-ink shadow-md shadow-accent/40"
                style={{ left: `${progress}%`, transition: "left 500ms ease" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
