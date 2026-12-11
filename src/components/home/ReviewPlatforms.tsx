import Sparkle from "@/components/shared/Sparkle";
import TextStat from "@/components/shared/TextStat";
import { Chip } from "@heroui/react";
import Image from "next/image";

function Rating() {
  return (
    <div aria-label="Rated 5 out of 5 stars" className="mt-2">
      {Array.from({ length: 5 }, (_, index) => (
        <span aria-hidden="true" key={index} className="text-amber-500 text-2xl">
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
          <TextStat>Why Choose Us</TextStat>
        </div>

        <h2 className="mt-2 font-mono text-center text-xl font-medium">
          Why Users Choose Us?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">

          <article aria-label="Google reviews" className="border border-[#FDF5A6] rounded-lg text-center py-8">
            <div aria-hidden="true" className="w-1/2 mx-auto">
              <Image src={"/google.png"} alt="Google" width={150} height={150} />
            </div>
            <Rating />
          </article>

          <article aria-label="Trustpilot reviews" className="border border-[#FDF5A6] rounded-lg text-center py-8">
            <div aria-hidden="true" className="w-1/2 mx-auto">
              <Image
                src={"/trustpilot.png"}
                alt="Google"
                width={150}
                height={150}
              />
            </div>
            <Rating />
          </article>

          <article aria-label="Facebook reviews" className="border border-[#FDF5A6] rounded-lg text-center py-8">
            <div aria-hidden="true" className="w-1/2 mx-auto">
              <Image
                src={"/facebook.png"}
                alt="Google"
                width={150}
                height={150}
              />
            </div>
            <Rating />
          </article>
        </div>
      </div>
    </section>
  );
}
