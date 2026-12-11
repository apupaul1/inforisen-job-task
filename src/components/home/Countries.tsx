import { Fragment } from "react";
import { Card, Chip } from "@heroui/react";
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

type Country = {
  id: number;
  title: string;
  description: string;
  flag: string;
  position: string;
  nodeTop: string;
  connectorSide: string;
  connectorGradient: string;
  lineSide: string;
  lineGradient: string;
};

const countries: Country[] = [
  {
    id: 1,
    title: "Best SMM Panel in the USA",
    description:
      "The USA features a competitive SMM panel market, with diverse providers offering a range of services, including likes, shares, views, and followers to help individuals and brands expand their reach and maximize results.",
    flag: "/flag-us.svg",
    position: "md:left-0 md:top-1/5",
    nodeTop: "top-1/5",
    connectorSide: "right-1/2",
    connectorGradient: "bg-linear-to-r from-amber-600/40 to-amber-400",
    lineSide: "-right-16",
    lineGradient: "bg-linear-to-l from-transparent to-amber-400",
  },
  {
    id: 2,
    title: "Best SMM Panel in India",
    description:
      "India's SMM panel scene is booming, featuring providers like YouApp, Manager, and Instant-PrimeTools, among others. These platforms offer wide range of services including Instagram, Facebook, YouTube, and TikTok, all tailored to fit Indian targeting preferences and business needs.",
    flag: "/flag-in.svg",
    position: "md:right-0 md:top-2/5",
    nodeTop: "top-2/5",
    connectorSide: "left-1/2",
    connectorGradient: "bg-linear-to-r from-amber-400 to-amber-600/40",
    lineSide: "-left-16",
    lineGradient: "bg-linear-to-r from-transparent to-amber-400",
  },
  {
    id: 3,
    title: "Best SMM Panel in Bangladesh",
    description:
      "Bangladesh's SMM panel market is expanding, offering various services and packages that cater to differing needs and business objectives. It features top-tier platforms with comprehensive features.",
    flag: "/flag-bd.svg",
    position: "md:left-0 md:top-3/5",
    nodeTop: "top-3/5",
    connectorSide: "right-1/2",
    connectorGradient: "bg-linear-to-r from-amber-600/40 to-amber-400",
    lineSide: "-right-16",
    lineGradient: "bg-linear-to-l from-transparent to-amber-400",
  },
  {
    id: 4,
    title: "Best SMM Panel in the UK",
    description:
      "Features IvySMM as the dominant platform for UK businesses and creators, offering follower kits, likes, views, and resources. Its services span major platforms, including Facebook, and YouTube, catering to the needs of users across the UK.",
    flag: "/flag-gb.svg",
    position: "md:right-0 md:top-4/5",
    nodeTop: "top-4/5",
    connectorSide: "left-1/2",
    connectorGradient: "bg-linear-to-r from-amber-400 to-amber-600/40",
    lineSide: "-left-16",
    lineGradient: "bg-linear-to-r from-transparent to-amber-400",
  },
];

export default function Countries() {
  return (
    <section
      aria-labelledby="countries-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-amber-900/20 to-transparent" />
        <div className="absolute -left-48 -top-48 size-128 rounded-full bg-orange-900/30 blur-3xl" />
        <div className="absolute left-0 top-0 size-96 rounded-full bg-amber-900/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 py-16 lg:px-8">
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
            SMM Panel Provider
          </Chip>
        </div>

        <h2
          className="mt-4 text-balance text-center text-xl font-semibold lg:text-2xl"
          id="countries-heading"
        >
          <span>Best SMM Panel Provider: </span>
          <span className="text-accent">By Countries</span>
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-center text-xs leading-relaxed text-white/50">
          The best SMM panel provider to country varies based on specific needs
          and preferences, but several stand out in key regions.
        </p>

        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 hidden h-4/5 w-0.5 -translate-x-1/2 bg-linear-to-b from-amber-300 via-amber-500 to-amber-700/30 shadow-md shadow-amber-500/30 md:block"
          />
          <div
            aria-hidden="true"
            className="absolute right-1/2 top-0 hidden h-px w-20 bg-linear-to-l from-transparent to-amber-300 md:block"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:block"
          >
            {countries.map((country) => (
              <Fragment key={country.id}>
                <span
                  className={`absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-4 ring-amber-500/20 shadow-lg shadow-accent/50 ${country.nodeTop}`}
                />
                <span
                  className={`absolute h-px w-20 -translate-y-1/2 ${country.connectorSide} ${country.nodeTop} ${country.connectorGradient}`}
                />
              </Fragment>
            ))}
          </div>

          <div className="flex flex-col gap-4 md:block md:h-128">
            {countries.map((country) => (
              <div
                className={`relative w-full md:absolute md:w-2/5 md:-translate-y-1/2 ${country.position}`}
                key={country.id}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -top-1 hidden h-px w-16 md:block ${country.lineSide} ${country.lineGradient}`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 hidden h-px w-16 md:block ${country.lineSide} ${country.lineGradient}`}
                />

                <Card className="w-full rounded-lg border border-amber-600/40 bg-stone-900 p-5 shadow-xl shadow-black/40">
                  <h3 className="text-sm font-semibold text-accent">
                    {country.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone-400">
                    {country.description}
                  </p>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-lg rounded-xl border border-amber-600/30 bg-stone-900 p-6 text-center shadow-xl shadow-black/40">
          <p className="text-xs leading-relaxed text-stone-400">
            These providers excel in their respective countries by offering
            tailored solutions, understanding local dynamics, and delivering
            satisfying results for users seeking to enhance their social media
            presence and engagement.
          </p>

          <div
            aria-label="Flags of the United States, India, Bangladesh and the United Kingdom"
            className="mt-4 flex items-center justify-center gap-3"
            role="img"
          >
            {countries.map((country) => (
              <Image
                alt=""
                className="rounded-sm shadow-md shadow-black/40"
                height={24}
                key={country.id}
                src={country.flag}
                width={36}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
