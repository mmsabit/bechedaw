import Image from "next/image";
import { MdArrowForward } from "react-icons/md";

export default function BecomeSellerCTA() {
  return (
    <section id="become-seller" className="bg-light-background py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-light-outline-variant lg:grid-cols-12">
          <div className="flex flex-col items-start justify-center gap-5 bg-light-secondary p-8 text-light-on-secondary sm:p-12 lg:col-span-7">
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-secondary lg:text-headline-lg">Have Something to Sell?</h2>
            <p className="max-w-prose text-pretty font-body text-body-lg text-light-secondary-container">Turn your unused items into something valuable. Join our community and connect with buyers who are looking for exactly what you have.</p>
            <div className="pt-1">
              <a href="/signup" className="inline-flex items-center justify-center gap-2 rounded bg-light-surface px-6 py-3.5 font-label text-label-lg text-light-secondary transition-colors duration-state-change hover:bg-light-secondary-container">
                <span>Start Selling Today</span><MdArrowForward className="text-[18px]" aria-hidden="true" />
              </a>
            </div>
            <p className="font-label text-label-md text-light-secondary-container">Simple listings. Trusted buyers. Secure transactions.</p>
          </div>
          <div className="relative min-h-65 bg-light-surface-container-low lg:col-span-5">
            <Image src="/images/image_15.png" alt="Seller packing pre-owned items" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
