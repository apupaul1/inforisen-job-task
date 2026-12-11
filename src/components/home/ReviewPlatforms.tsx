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

function Rating() {
  return (
    <div aria-label="Rated 5 out of 5 stars" className="review-rating">
      {Array.from({ length: 5 }, (_, index) => (
        <span aria-hidden="true" key={index}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function ReviewPlatforms() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="relative isolate overflow-hidden font-display text-white"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="object-cover object-center"
        fill
        loading="eager"
        sizes="100vw"
        src="/Bg-gradient.png"
      />
      <div className="relative z-10 mx-auto w-full max-w-275 px-6 py-12">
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
            Why Choose Us
          </Chip>
        </div>

        <h2
          className="mt-4 text-balance text-center text-2xl font-semibold"
          id="reviews-heading"
        >
          Why Users Choose Us?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3">
          <article aria-label="Google reviews" className="review-card">
            <div aria-hidden="true" className="review-brand google-brand">
              <span>G</span>
              <span>o</span>
              <span>o</span>
              <span>g</span>
              <span>l</span>
              <span>e</span>
            </div>
            <Rating />
          </article>

          <article aria-label="Trustpilot reviews" className="review-card">
            <div aria-hidden="true" className="review-brand trustpilot-brand">
              <span className="trustpilot-star">★</span>
              <span>Trustpilot</span>
            </div>
            <Rating />
          </article>

          <article aria-label="Facebook reviews" className="review-card">
            <div aria-hidden="true" className="review-brand facebook-brand">
              facebook
            </div>
            <Rating />
          </article>
        </div>
      </div>
    </section>
  );
}
