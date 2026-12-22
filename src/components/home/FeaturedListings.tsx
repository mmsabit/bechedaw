import Image from "next/image";
import { MdArrowForward, MdLocationOn } from "react-icons/md";
import WishlistButton from "@/components/WishlistButton";

const listings = [
  { image: "/images/image_9.png", imageAlt: "iPhone 13 128GB", wishlistName: "iPhone 13", featured: true, category: "Electronics", condition: "Like New", conditionClass: "bg-light-primary-container text-light-on-primary-container", title: "iPhone 13 (128GB)", description: "Battery health 91%, original box and cable included. Zero scratches.", price: "৳42,000", oldPrice: "৳54,000", sellerImage: "/images/image_10.png", sellerAlt: "Tariqul Islam", sellerName: "Tariqul Islam", location: "Dhanmondi" },
  { image: "/images/image_11.png", imageAlt: "Canon EOS 200D DSLR", wishlistName: "Canon EOS 200D", featured: true, category: "Electronics", condition: "Like New", conditionClass: "bg-light-primary-container text-light-on-primary-container", title: "Canon EOS 200D", description: "Includes 18-55mm kit lens, 32GB SD card, and padded carry bag.", price: "৳38,000", sellerImage: "/images/image_12.png", sellerAlt: "Nusrat Jahan", sellerName: "Nusrat Jahan", location: "Banani" },
  { image: "/images/image_13.png", imageAlt: "Wooden Study Table", wishlistName: "Wooden Study Table", category: "Furniture", condition: "Used", conditionClass: "bg-light-surface-container text-light-on-surface-variant", title: "Wooden Study Table", description: "Solid teak wood desk with smooth drawer, ideal for home office setups.", price: "৳4,500", oldPrice: "৳6,200", sellerImage: "/images/image_10.png", sellerAlt: "Rafiq Ahmed", sellerName: "Rafiq Ahmed", location: "Uttara" },
  { image: "/images/gaming-headphones.png", imageAlt: "Gaming Headphones", wishlistName: "Gaming Headphones", featured: true, category: "Electronics", condition: "Refurbished", conditionClass: "bg-light-secondary-container text-light-on-secondary-container", title: "Gaming Headphones", description: "Low-latency wireless surround headset with noise-canceling mic.", price: "৳2,200", sellerImage: "/images/image_14.png", sellerAlt: "Samira Chowdhury", sellerName: "Samira C.", location: "Mirpur" },
];

export default function FeaturedListings() {
  return (
    <section id="featured" className="bg-light-background py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
          <div>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">Discover Featured Finds</h2>
            <p className="mt-1.5 text-pretty font-body text-body-lg text-light-on-surface-variant">Handpicked deals worth checking out.</p>
          </div>
          <a href="#featured" className="inline-flex shrink-0 items-center gap-1.5 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary">
            <span>View All Listings</span><MdArrowForward className="text-[18px]" aria-hidden="true" />
          </a>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {listings.map((listing) => (
            <article key={listing.title} className="group flex h-full flex-col justify-between overflow-hidden rounded-md border border-light-outline-variant bg-light-surface transition-all duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:shadow-md">
              <div>
                <div className="relative aspect-4/3 overflow-hidden bg-light-surface-container-low">
                  <Image src={listing.image} alt={listing.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-surface-enter group-hover:scale-105" />
                  {listing.featured && <span className="absolute left-3 top-3 rounded-full bg-accent-container px-2.5 py-1 font-label text-label-sm text-on-accent-container">Featured</span>}
                  <WishlistButton itemName={listing.wishlistName} />
                </div>
                <div className="flex flex-col gap-2.5 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-light-primary">{listing.category}</span>
                    <span className={`rounded-full px-2.5 py-0.5 font-label text-label-sm ${listing.conditionClass}`}>{listing.condition}</span>
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface">{listing.title}</h3>
                  <p className="line-clamp-2 font-body text-body-md text-light-on-surface-variant">{listing.description}</p>
                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="tabular-nums font-headline text-title-lg text-light-primary">{listing.price}</span>
                    {listing.oldPrice && <span className="tabular-nums font-body text-body-md text-light-outline line-through">{listing.oldPrice}</span>}
                  </div>
                  <div className="flex items-center justify-between border-t border-light-outline-variant pt-2 text-light-on-surface-variant">
                    <div className="flex min-w-0 items-center gap-2">
                      <Image src={listing.sellerImage} alt={listing.sellerAlt} width={24} height={24} className="h-6 w-6 shrink-0 rounded-full object-cover" />
                      <span className="truncate font-label text-label-sm">{listing.sellerName}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1 font-body text-label-sm">
                      <MdLocationOn className="text-[15px] text-light-primary" aria-hidden="true" /><span>{listing.location}</span>
                    </div>
                  </div>
                </div>
              </div>
              <footer className="px-4 pb-4 pt-1">
                <a href="#details" className="inline-flex w-full items-center justify-center rounded bg-light-primary-container px-4 py-2.5 font-label text-label-lg text-light-on-primary-container transition-colors duration-state-change hover:bg-light-primary hover:text-light-on-primary"><span>View Details</span></a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
