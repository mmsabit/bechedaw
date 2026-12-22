import Image from "next/image";
import { MdArrowForward, MdAutoAwesome, MdSmartToy } from "react-icons/md";

const assistantPicks = [
  { image: "/images/image_9.png", alt: "iPhone 12 Mini", title: "iPhone 12 Mini", price: "৳27,500", meta: "Banani · Like New" },
  { image: "/images/image_9.png", alt: "iPhone 11 Pro", title: "iPhone 11 Pro", price: "৳29,000", meta: "Dhanmondi · Good" },
];

export default function AIShoppingAssistant() {
  return (
    <section className="border-t border-light-outline-variant bg-light-background py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-light-outline-variant bg-light-surface p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col items-start gap-5 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-light-primary-container px-3 py-1 font-label text-label-md text-light-on-primary-container">
                <MdSmartToy className="text-[16px]" aria-hidden="true" /><span>Bechedaw Assistant</span>
              </span>
              <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">Not Sure What You&apos;re Looking For?</h2>
              <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">Tell our AI shopping assistant what you need, and discover products that match your budget, preferences, and location.</p>
              <a href="#featured" className="inline-flex items-center justify-center gap-2 rounded bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary">
                <span>Try AI Assistant</span><MdArrowForward className="text-[18px]" aria-hidden="true" />
              </a>
            </div>
            <div className="lg:col-span-7">
              <div className="flex flex-col gap-4 rounded-lg border border-light-outline-variant bg-light-background p-4 sm:p-6">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-light-primary text-light-on-primary" aria-hidden="true"><MdAutoAwesome className="text-[18px]" aria-hidden="true" /></span>
                    <div><p className="font-title text-label-lg text-light-on-surface">Bechedaw Assistant</p><p className="font-body text-label-sm text-light-primary">Online · Instant matching</p></div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-md rounded-lg rounded-tr-sm bg-light-primary px-4 py-2.5 text-light-on-primary"><p className="font-body text-body-md">&quot;I need a used iPhone under ৳30,000 in Dhaka.&quot;</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-light-primary-container text-light-primary" aria-hidden="true"><MdSmartToy className="text-[16px]" aria-hidden="true" /></span>
                  <div className="flex min-w-0 flex-1 flex-col gap-3">
                    <div className="rounded-lg rounded-tl-sm border border-light-outline-variant bg-light-surface px-4 py-2.5"><p className="font-body text-body-md text-light-on-surface">I found 2 verified iPhones in Dhaka under ৳30,000 with 85%+ battery health:</p></div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {assistantPicks.map((pick) => (
                        <div key={pick.title} className="flex items-center gap-3 rounded border border-light-outline-variant bg-light-surface p-3">
                          <Image src={pick.image} alt={pick.alt} width={56} height={56} className="h-14 w-14 shrink-0 rounded-sm object-cover" />
                          <div className="min-w-0"><p className="truncate font-title text-label-lg text-light-on-surface">{pick.title}</p><p className="tabular-nums font-headline text-label-lg text-light-primary">{pick.price}</p><p className="font-body text-label-sm text-light-on-surface-variant">{pick.meta}</p></div>
                        </div>
                      ))}
                    </div>
                    <div className="inline-flex items-center gap-2 font-body text-label-sm text-light-on-surface-variant">
                      <span className="flex items-center gap-1" aria-hidden="true"><span className="h-1.5 w-1.5 rounded-full bg-light-primary" /><span className="h-1.5 w-1.5 rounded-full bg-light-primary opacity-70" /><span className="h-1.5 w-1.5 rounded-full bg-light-primary opacity-40" /></span>
                      <span>Checking 4 more listings near Mirpur...</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
