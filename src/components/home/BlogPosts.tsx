"use client";

import type { ComponentProps, Ref } from "react";
import Image from "next/image";
import { Button, Card, Chip } from "@heroui/react";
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

const posts = [
  {
    image: "/blog-brain.png",
    tag: "SMM Panel",
    date: "Sunday, 08 Mar 2026",
    title: "What is SMM Panel? Why SMM Panels are Important in 2024?",
    description:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
  },
  {
    image: "/blog-cubes.png",
    tag: "Marketing",
    date: "Sunday, 08 Mar 2026",
    title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    description:
      "Welcome to the most complete guide on TikTok SMM Panel! If you want to improve your TikTok presence, gain more followers, likes, views, and comments...",
  },
  {
    image: "/blog-crystal.png",
    tag: "SMM Panel",
    date: "Sunday, 08 Mar 2026",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    description:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
  },
];

export default function BlogPosts() {
  return (
    <section
      aria-labelledby="blog-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-12 pb-16">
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

        <div className="mt-3 text-center">
          <Chip
            className="border border-accent/40 bg-accent/10 text-accent"
            size="sm"
            variant="tertiary"
          >
            Our Blogs
          </Chip>
        </div>

        <h2
          className="mt-3 text-balance text-center text-2xl font-semibold md:text-3xl"
          id="blog-heading"
        >
          Recently Posted <span className="text-accent">Blog</span>
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-center text-xs leading-snug text-white/50">
          This section addresses frequently asked questions to help you better
          understand our services, timelines, and how we deliver consistent,
          high-quality results.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Card
              className="rounded-xl border-none bg-transparent p-0 shadow-none"
              key={post.title}
            >
              <div className="relative h-52 overflow-hidden rounded-xl">
                <Image
                  alt=""
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  src={post.image}
                />
                <Chip
                  className="absolute right-3 bottom-3 border-none bg-white/95 text-xs font-semibold text-accent"
                  size="sm"
                  variant="tertiary"
                >
                  {post.tag}
                </Chip>
              </div>

              <div className="pt-4">
                <p className="text-xs text-accent">{post.date}</p>
                <h3 className="mt-2 text-base font-semibold leading-snug">
                  {post.title}
                </h3>
                <p className="mt-2 text-xs leading-snug text-white/50">
                  {post.description}
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent"
                  href="#blog"
                >
                  Read More
                  <ArrowUpRight className="size-3" />
                </a>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            className="rounded-lg shadow-lg shadow-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            render={linkRender("#blog")}
          >
            View Our All Blog Post
            <ArrowUpRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
