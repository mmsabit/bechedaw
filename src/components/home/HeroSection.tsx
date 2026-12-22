import Image from "next/image";
import { MdArrowForward, MdVerified } from "react-icons/md";

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-light-background pb-14 pt-10 lg:pb-20 lg:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-primary-container px-3.5 py-1.5 font-label text-label-md text-light-on-primary-container">
              <MdVerified className="text-[16px]" aria-hidden="true" />
              <span>Your Community Marketplace</span>
            </span>
            <h1 className="text-balance font-display text-display-lg-mobile text-light-on-background lg:text-display-lg">
              Find Great Deals. Give Good Things a{" "}
              <span className="text-light-primary">Second Life.</span>
            </h1>
            <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">
              Discover quality pre-owned products at affordable prices. Buy smarter,
              sell easier, and connect with trusted people in your community.
            </p>
            <div className="flex w-full flex-wrap items-center gap-3.5 sm:w-auto">
              <a href="#featured" className="inline-flex w-full items-center justify-center gap-2 rounded bg-light-primary px-6 py-3.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary sm:w-auto">
                <span>Explore Listings</span>
                <MdArrowForward className="text-[18px]" aria-hidden="true" />
              </a>
              <a href="#become-seller" className="inline-flex w-full items-center justify-center gap-2 rounded border border-light-outline-variant bg-light-surface px-6 py-3.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container-low sm:w-auto">
                <span>Start Selling</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="flex flex-col gap-4 rounded-xl border border-light-outline-variant bg-light-primary-container p-4 sm:p-5">
              <div className="relative aspect-4/3 overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface">
                <Image src="/images/image_2.png" alt="Curated pre-owned smartphone, DSLR camera, mid-century armchair, and leather tote in a sunlit room" fill preload sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  ["12,400+", "Verified Listings"],
                  ["100%", "Secure Escrow"],
                  ["4.9 / 5", "Community Trust"],
                ].map(([value, label]) => (
                  <div key={label} className="flex flex-col gap-0.5 rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-3">
                    <span className="tabular-nums font-headline text-title-lg text-light-primary">{value}</span>
                    <span className="font-body text-label-sm text-light-on-surface-variant">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
