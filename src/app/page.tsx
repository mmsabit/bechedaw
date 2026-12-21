import type { CSSProperties } from "react";
import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import WishlistButton from "@/components/WishlistButton";

function Icon({
  name,
  className = "",
  style,
}: {
  name: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      aria-hidden="true"
      style={style}
    >
      {name}
    </span>
  );
}

const categories = [
  {
    title: "Electronics",
    count: "1,240 listings",
    image: "/images/image_3.png",
    alt: "Electronics category",
  },
  {
    title: "Furniture",
    count: "680 listings",
    image: "/images/image_4.png",
    alt: "Furniture category",
  },
  {
    title: "Vehicles",
    count: "315 listings",
    image: "/images/image_5.png",
    alt: "Vehicles category",
  },
  {
    title: "Books",
    count: "920 listings",
    image: "/images/image_6.png",
    alt: "Books category",
  },
  {
    title: "Fashion",
    count: "1,510 listings",
    image: "/images/image_7.png",
    alt: "Fashion category",
  },
  {
    title: "Home Appliances",
    count: "430 listings",
    image: "/images/image_8.png",
    alt: "Home Appliances category",
  },
];

type Listing = {
  image: string;
  imageAlt: string;
  wishlistName: string;
  featured?: boolean;
  category: string;
  condition: string;
  conditionClass: string;
  title: string;
  description: string;
  price: string;
  oldPrice?: string;
  sellerImage: string;
  sellerAlt: string;
  sellerName: string;
  location: string;
};

const listings: Listing[] = [
  {
    image: "/images/image_9.png",
    imageAlt: "iPhone 13 128GB",
    wishlistName: "iPhone 13",
    featured: true,
    category: "Electronics",
    condition: "Like New",
    conditionClass:
      "bg-light-primary-container text-light-on-primary-container",
    title: "iPhone 13 (128GB)",
    description:
      "Battery health 91%, original box and cable included. Zero scratches.",
    price: "৳42,000",
    oldPrice: "৳54,000",
    sellerImage: "/images/image_10.png",
    sellerAlt: "Tariqul Islam",
    sellerName: "Tariqul Islam",
    location: "Dhanmondi",
  },
  {
    image: "/images/image_11.png",
    imageAlt: "Canon EOS 200D DSLR",
    wishlistName: "Canon EOS 200D",
    featured: true,
    category: "Electronics",
    condition: "Like New",
    conditionClass:
      "bg-light-primary-container text-light-on-primary-container",
    title: "Canon EOS 200D",
    description:
      "Includes 18-55mm kit lens, 32GB SD card, and padded carry bag.",
    price: "৳38,000",
    sellerImage: "/images/image_12.png",
    sellerAlt: "Nusrat Jahan",
    sellerName: "Nusrat Jahan",
    location: "Banani",
  },
  {
    image: "/images/image_13.png",
    imageAlt: "Wooden Study Table",
    wishlistName: "Wooden Study Table",
    category: "Furniture",
    condition: "Used",
    conditionClass:
      "bg-light-surface-container text-light-on-surface-variant",
    title: "Wooden Study Table",
    description:
      "Solid teak wood desk with smooth drawer, ideal for home office setups.",
    price: "৳4,500",
    oldPrice: "৳6,200",
    sellerImage: "/images/image_10.png",
    sellerAlt: "Rafiq Ahmed",
    sellerName: "Rafiq Ahmed",
    location: "Uttara",
  },
  {
    image: "/images/gaming-headphones.png",
    imageAlt: "Gaming Headphones",
    wishlistName: "Gaming Headphones",
    featured: true,
    category: "Electronics",
    condition: "Refurbished",
    conditionClass:
      "bg-light-secondary-container text-light-on-secondary-container",
    title: "Gaming Headphones",
    description:
      "Low-latency wireless surround headset with noise-canceling mic.",
    price: "৳2,200",
    sellerImage: "/images/image_14.png",
    sellerAlt: "Samira Chowdhury",
    sellerName: "Samira C.",
    location: "Mirpur",
  },
];

const trustFeatures = [
  {
    icon: "verified_user",
    title: "Verified Sellers",
    description:
      "Every seller goes through an approval process to improve marketplace trust.",
    accent: false,
  },
  {
    icon: "fact_check",
    title: "Moderated Listings",
    description: "Products are reviewed before becoming publicly available.",
    accent: false,
  },
  {
    icon: "shield_lock",
    title: "Secure Payments",
    description:
      "Complete transactions through trusted online payment gateways.",
    accent: false,
  },
  {
    icon: "reviews",
    title: "Community Reviews",
    description:
      "Make better decisions through buyer ratings and genuine reviews.",
    accent: false,
  },
  {
    icon: "auto_awesome",
    title: "AI Shopping Assistant",
    description:
      "Find suitable products faster with our intelligent shopping assistant.",
    accent: true,
  },
];

const steps = [
  {
    number: "01",
    title: "Create an Account",
    description: "Join Bechedaw as a buyer or seller.",
  },
  {
    number: "02",
    title: "Explore or List Products",
    description: "Browse products or create your own listing.",
  },
  {
    number: "03",
    title: "Complete Your Purchase",
    description: "Enjoy a secure and convenient payment experience.",
  },
  {
    number: "04",
    title: "Receive & Review",
    description: "Receive your product and share your experience.",
  },
];

const assistantPicks = [
  {
    image: "/images/image_9.png",
    alt: "iPhone 12 Mini",
    title: "iPhone 12 Mini",
    price: "৳27,500",
    meta: "Banani · Like New",
  },
  {
    image: "/images/image_9.png",
    alt: "iPhone 11 Pro",
    title: "iPhone 11 Pro",
    price: "৳29,000",
    meta: "Dhanmondi · Good",
  },
];

const testimonials = [
  {
    quote:
      "Bought a Canon DSLR from a verified seller in Banani. The condition matched every photo and the payment process felt completely safe.",
    image: "/images/image_12.png",
    name: "Farhana Yasmin",
    role: "Verified Buyer",
  },
  {
    quote:
      "Sold my study desk and monitor within two days of listing. Much cleaner and more respectful than dealing with random social media DMs.",
    image: "/images/image_10.png",
    name: "Mahmudul Hasan",
    role: "Verified Seller",
  },
  {
    quote:
      "The AI assistant helped me compare three laptops in my budget right here in Uttara. Saved me hours of scrolling.",
    image: "/images/image_14.png",
    name: "Tahmina Akter",
    role: "Verified Buyer",
  },
];

const footerColumns = [
  {
    heading: "Explore",
    links: [
      { label: "Browse Listings", href: "#featured" },
      { label: "Categories", href: "#categories" },
      { label: "Featured Products", href: "#featured" },
      { label: "Start Selling", href: "#become-seller" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "#why-bechedaw" },
      { label: "Contact", href: "#footer" },
      { label: "Terms & Conditions", href: "#terms" },
      { label: "Privacy Policy", href: "#privacy" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help Center", href: "#help" },
      { label: "Buying Guide", href: "#buying-guide" },
      { label: "Selling Guide", href: "#selling-guide" },
      { label: "FAQs", href: "#faqs" },
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="bg-light-background pt-10 pb-14 lg:pt-16 lg:pb-20 overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col items-start gap-6">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">
                  <Icon name="verified" className="text-[16px]" />
                  <span>Your Community Marketplace</span>
                </span>

                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background text-balance">
                  Find Great Deals. Give Good Things a{" "}
                  <span className="text-light-primary">Second Life.</span>
                </h1>

                <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                  Discover quality pre-owned products at affordable prices. Buy
                  smarter, sell easier, and connect with trusted people in your
                  community.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
                  <a
                    href="#featured"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change w-full sm:w-auto"
                  >
                    <span>Explore Listings</span>
                    <Icon name="arrow_forward" className="text-[18px]" />
                  </a>
                  <a
                    href="#become-seller"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change w-full sm:w-auto"
                  >
                    <span>Start Selling</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-light-primary-container rounded-xl p-4 sm:p-5 border border-light-outline-variant flex flex-col gap-4">
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-light-surface border border-light-outline-variant">
                    <Image
                      src="/images/image_2.png"
                      alt="Curated pre-owned smartphone, DSLR camera, mid-century armchair, and leather tote in a sunlit room"
                      fill
                      preload
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-light-surface border border-light-outline-variant rounded-md px-3.5 py-3 flex flex-col gap-0.5">
                      <span className="font-headline text-title-lg text-light-primary tabular-nums">
                        12,400+
                      </span>
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        Verified Listings
                      </span>
                    </div>
                    <div className="bg-light-surface border border-light-outline-variant rounded-md px-3.5 py-3 flex flex-col gap-0.5">
                      <span className="font-headline text-title-lg text-light-primary tabular-nums">
                        100%
                      </span>
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        Secure Escrow
                      </span>
                    </div>
                    <div className="bg-light-surface border border-light-outline-variant rounded-md px-3.5 py-3 flex flex-col gap-0.5">
                      <span className="font-headline text-title-lg text-light-primary tabular-nums">
                        4.9 / 5
                      </span>
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        Community Trust
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Categories */}
        <section
          id="categories"
          className="py-14 lg:py-20 bg-light-surface border-y border-light-outline-variant"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
              <div>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                  Explore Popular Categories
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant mt-1.5 text-pretty">
                  Discover great finds across categories you love.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-5 items-stretch">
              {categories.map((category) => (
                <a
                  key={category.title}
                  href="#featured"
                  className="group bg-light-background border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-all duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:border-light-primary"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-light-surface-container-low">
                    <Image
                      src={category.image}
                      alt={category.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                      className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5 flex items-center justify-between gap-2 flex-1">
                    <div>
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {category.title}
                      </h3>
                      <p className="font-body text-label-md text-light-on-surface-variant tabular-nums">
                        {category.count}
                      </p>
                    </div>
                    <Icon
                      name="arrow_forward"
                      className="text-light-primary text-[18px] transition-transform duration-state-change group-hover:translate-x-0.5"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Listings */}
        <section
          id="featured"
          className="py-14 lg:py-20 bg-light-background"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
              <div>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                  Discover Featured Finds
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant mt-1.5 text-pretty">
                  Handpicked deals worth checking out.
                </p>
              </div>
              <a
                href="#featured"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change shrink-0"
              >
                <span>View All Listings</span>
                <Icon name="arrow_forward" className="text-[18px]" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {listings.map((listing) => (
                <article
                  key={listing.title}
                  className="group bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between h-full transition-all duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <div className="relative aspect-[4/3] bg-light-surface-container-low overflow-hidden">
                      <Image
                        src={listing.image}
                        alt={listing.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
                      />
                      {listing.featured && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-accent-container text-on-accent-container font-label text-label-sm">
                          Featured
                        </span>
                      )}
                      <WishlistButton itemName={listing.wishlistName} />
                    </div>
                    <div className="p-4 flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-sm text-light-primary">
                          {listing.category}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${listing.conditionClass}`}
                        >
                          {listing.condition}
                        </span>
                      </div>
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {listing.title}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2">
                        {listing.description}
                      </p>
                      <div className="flex items-baseline gap-2 pt-1">
                        <span className="font-headline text-title-lg text-light-primary tabular-nums">
                          {listing.price}
                        </span>
                        {listing.oldPrice && (
                          <span className="font-body text-body-md text-light-outline line-through tabular-nums">
                            {listing.oldPrice}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant text-light-on-surface-variant">
                        <div className="flex items-center gap-2 min-w-0">
                          <Image
                            src={listing.sellerImage}
                            alt={listing.sellerAlt}
                            width={24}
                            height={24}
                            className="w-6 h-6 rounded-full object-cover shrink-0"
                          />
                          <span className="font-label text-label-sm truncate">
                            {listing.sellerName}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0 font-body text-label-sm">
                          <Icon
                            name="location_on"
                            className="text-[15px] text-light-primary"
                          />
                          <span>{listing.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <footer className="px-4 pb-4 pt-1">
                    <a
                      href="#details"
                      className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-primary-container text-light-on-primary-container font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"
                    >
                      <span>View Details</span>
                    </a>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Bechedaw */}
        <section
          id="why-bechedaw"
          className="py-14 lg:py-20 bg-light-surface-container-low border-y border-light-outline-variant"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Buy and Sell with Confidence
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant mt-2 text-pretty">
                Every layer of Bechedaw.com is designed to make pre-owned
                trading safe, transparent, and effortless.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
              {trustFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex flex-col gap-3 h-full"
                >
                  <span
                    className={`w-11 h-11 rounded flex items-center justify-center ${
                      feature.accent
                        ? "bg-accent-container text-on-accent-container"
                        : "bg-light-primary-container text-light-primary"
                    }`}
                    aria-hidden="true"
                  >
                    <Icon name={feature.icon} className="text-[24px]" />
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {feature.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-14 lg:py-20 bg-light-surface">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Start Buying and Selling in Four Easy Steps
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              <div
                className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-px bg-light-outline-variant"
                aria-hidden="true"
              />
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="relative flex flex-col items-start lg:items-center lg:text-center gap-3"
                >
                  <div
                    className={`w-14 h-14 rounded-full font-headline text-title-lg flex items-center justify-center tabular-nums relative z-10 ring-4 ring-light-surface ${
                      index === 0
                        ? "bg-light-primary text-light-on-primary"
                        : "bg-light-primary-container text-light-on-primary-container border border-light-primary"
                    }`}
                  >
                    {step.number}
                  </div>
                  <h3 className="font-title text-title-lg text-light-on-surface mt-1">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AI Shopping Assistant Promotion */}
        <section className="py-14 lg:py-20 bg-light-background border-t border-light-outline-variant">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-light-surface border border-light-outline-variant rounded-xl p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5 flex flex-col items-start gap-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">
                    <Icon name="smart_toy" className="text-[16px]" />
                    <span>Bechedaw Assistant</span>
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                    Not Sure What You&apos;re Looking For?
                  </h2>
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                    Tell our AI shopping assistant what you need, and discover
                    products that match your budget, preferences, and location.
                  </p>
                  <a
                    href="#featured"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change"
                  >
                    <span>Try AI Assistant</span>
                    <Icon name="arrow_forward" className="text-[18px]" />
                  </a>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-light-background border border-light-outline-variant rounded-lg p-4 sm:p-6 flex flex-col gap-4">
                    <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center"
                          aria-hidden="true"
                        >
                          <Icon name="auto_awesome" className="text-[18px]" />
                        </span>
                        <div>
                          <p className="font-title text-label-lg text-light-on-surface">
                            Bechedaw Assistant
                          </p>
                          <p className="font-body text-label-sm text-light-primary">
                            Online · Instant matching
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <div className="bg-light-primary text-light-on-primary rounded-lg rounded-tr-sm px-4 py-2.5 max-w-md">
                        <p className="font-body text-body-md">
                          &quot;I need a used iPhone under ৳30,000 in
                          Dhaka.&quot;
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span
                        className="w-7 h-7 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        <Icon name="smart_toy" className="text-[16px]" />
                      </span>
                      <div className="flex flex-col gap-3 flex-1 min-w-0">
                        <div className="bg-light-surface border border-light-outline-variant rounded-lg rounded-tl-sm px-4 py-2.5">
                          <p className="font-body text-body-md text-light-on-surface">
                            I found 2 verified iPhones in Dhaka under ৳30,000
                            with 85%+ battery health:
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {assistantPicks.map((pick) => (
                            <div
                              key={pick.title}
                              className="bg-light-surface border border-light-outline-variant rounded p-3 flex items-center gap-3"
                            >
                              <Image
                                src={pick.image}
                                alt={pick.alt}
                                width={56}
                                height={56}
                                className="w-14 h-14 rounded-sm object-cover shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="font-title text-label-lg text-light-on-surface truncate">
                                  {pick.title}
                                </p>
                                <p className="font-headline text-label-lg text-light-primary tabular-nums">
                                  {pick.price}
                                </p>
                                <p className="font-body text-label-sm text-light-on-surface-variant">
                                  {pick.meta}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="inline-flex items-center gap-2 text-light-on-surface-variant font-body text-label-sm">
                          <span
                            className="flex items-center gap-1"
                            aria-hidden="true"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-light-primary" />
                            <span className="w-1.5 h-1.5 rounded-full bg-light-primary opacity-70" />
                            <span className="w-1.5 h-1.5 rounded-full bg-light-primary opacity-40" />
                          </span>
                          <span>
                            Checking 4 more listings near Mirpur...
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-14 lg:py-20 bg-light-surface border-t border-light-outline-variant">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                What Our Community Says
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {testimonials.map((testimonial) => (
                <article
                  key={testimonial.name}
                  className="bg-light-background border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 h-full"
                >
                  <div className="flex flex-col gap-3">
                    <div
                      className="flex items-center gap-0.5 text-accent"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }, (_, index) => (
                        <Icon
                          key={index}
                          name="star"
                          className="text-[18px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        />
                      ))}
                    </div>
                    <p className="font-body text-body-md text-light-on-surface text-pretty">
                      {testimonial.quote}
                    </p>
                  </div>
                  <header className="flex items-center gap-3 pt-3 border-t border-light-outline-variant">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                    />
                    <div>
                      <h3 className="font-title text-label-lg text-light-on-surface">
                        {testimonial.name}
                      </h3>
                      <p className="font-body text-label-sm text-light-primary">
                        {testimonial.role}
                      </p>
                    </div>
                  </header>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Become a Seller CTA */}
        <section
          id="become-seller"
          className="py-14 lg:py-20 bg-light-background"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-light-secondary text-light-on-secondary p-8 sm:p-12 flex flex-col justify-center items-start gap-5">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-secondary text-balance">
                  Have Something to Sell?
                </h2>
                <p className="font-body text-body-lg text-light-secondary-container max-w-prose text-pretty">
                  Turn your unused items into something valuable. Join our
                  community and connect with buyers who are looking for exactly
                  what you have.
                </p>
                <div className="pt-1">
                  <a
                    href="#register"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-surface text-light-secondary font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change"
                  >
                    <span>Start Selling Today</span>
                    <Icon name="arrow_forward" className="text-[18px]" />
                  </a>
                </div>
                <p className="font-label text-label-md text-light-secondary-container">
                  Simple listings. Trusted buyers. Secure transactions.
                </p>
              </div>
              <div className="relative lg:col-span-5 min-h-[260px] bg-light-surface-container-low">
                <Image
                  src="/images/image_15.png"
                  alt="Seller packing pre-owned items"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        id="footer"
        className="bg-light-inverse-surface text-light-inverse-on-surface pt-14 pb-8"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-light-on-surface-variant/30">
            <div className="flex flex-col gap-4">
              <a
                href="#top"
                className="inline-flex items-center bg-light-surface rounded px-3 py-1.5 w-fit"
              >
                <Image
                  src="/images/image_1.png"
                  alt="Bechedaw.com — Community Marketplace"
                  width={1536}
                  height={1024}
                  className="h-10 w-auto object-contain"
                />
              </a>
              <p className="font-body text-body-md text-light-secondary-container">
                A trusted community marketplace for buying and selling quality
                pre-owned products across Bangladesh.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href="#x"
                  aria-label="Bechedaw on X"
                  className="w-9 h-9 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center hover:bg-light-primary transition-colors duration-state-change"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="#facebook"
                  aria-label="Bechedaw on Facebook"
                  className="w-9 h-9 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center hover:bg-light-primary transition-colors duration-state-change"
                >
                  <Icon name="public" className="text-[18px]" />
                </a>
                <a
                  href="#instagram"
                  aria-label="Bechedaw on Instagram"
                  className="w-9 h-9 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center hover:bg-light-primary transition-colors duration-state-change"
                >
                  <Icon name="photo_camera" className="text-[18px]" />
                </a>
              </div>
            </div>

            {footerColumns.map((column) => (
              <div key={column.heading} className="flex flex-col gap-3">
                <h3 className="font-title text-label-lg text-light-inverse-on-surface">
                  {column.heading}
                </h3>
                <ul className="flex flex-col gap-2.5 font-body text-body-md text-light-secondary-container">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="hover:text-light-inverse-on-surface transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-label-md text-light-secondary-container">
            <p>© 2026 Bechedaw.com. All rights reserved.</p>
            <p>Built for trusted local buying &amp; selling.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
