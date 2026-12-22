import { MdAutoAwesome, MdFactCheck, MdReviews, MdSecurity, MdVerifiedUser } from "react-icons/md";

const trustFeatures = [
  { icon: MdVerifiedUser, title: "Verified Sellers", description: "Every seller goes through an approval process to improve marketplace trust.", accent: false },
  { icon: MdFactCheck, title: "Moderated Listings", description: "Products are reviewed before becoming publicly available.", accent: false },
  { icon: MdSecurity, title: "Secure Payments", description: "Complete transactions through trusted online payment gateways.", accent: false },
  { icon: MdReviews, title: "Community Reviews", description: "Make better decisions through buyer ratings and genuine reviews.", accent: false },
  { icon: MdAutoAwesome, title: "AI Shopping Assistant", description: "Find suitable products faster with our intelligent shopping assistant.", accent: true },
];

export default function WhyBechedaw() {
  return (
    <section id="why-bechedaw" className="border-y border-light-outline-variant bg-light-surface-container-low py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">Buy and Sell with Confidence</h2>
          <p className="mt-2 text-pretty font-body text-body-lg text-light-on-surface-variant">Every layer of Bechedaw.com is designed to make pre-owned trading safe, transparent, and effortless.</p>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {trustFeatures.map((feature) => (
            <div key={feature.title} className="flex h-full flex-col gap-3 rounded-md border border-light-outline-variant bg-light-surface p-5">
              <span className={`flex h-11 w-11 items-center justify-center rounded ${feature.accent ? "bg-accent-container text-on-accent-container" : "bg-light-primary-container text-light-primary"}`} aria-hidden="true">
                <feature.icon className="text-[24px]" aria-hidden="true" />
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">{feature.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
