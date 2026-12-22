import Image from "next/image";
import { MdArrowForward } from "react-icons/md";

const categories = [
  { title: "Electronics", count: "1,240 listings", image: "/images/image_3.png", alt: "Electronics category" },
  { title: "Furniture", count: "680 listings", image: "/images/image_4.png", alt: "Furniture category" },
  { title: "Vehicles", count: "315 listings", image: "/images/image_5.png", alt: "Vehicles category" },
  { title: "Books", count: "920 listings", image: "/images/image_6.png", alt: "Books category" },
  { title: "Fashion", count: "1,510 listings", image: "/images/image_7.png", alt: "Fashion category" },
  { title: "Home Appliances", count: "430 listings", image: "/images/image_8.png", alt: "Home Appliances category" },
];

export default function PopularCategories() {
  return (
    <section id="categories" className="border-y border-light-outline-variant bg-light-surface py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
          <div>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">Explore Popular Categories</h2>
            <p className="mt-1.5 text-pretty font-body text-body-lg text-light-on-surface-variant">Discover great finds across categories you love.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 items-stretch gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {categories.map((category) => (
            <a key={category.title} href="#featured" className="group flex h-full flex-col overflow-hidden rounded-md border border-light-outline-variant bg-light-background transition-all duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:border-light-primary">
              <div className="relative aspect-4/3 overflow-hidden bg-light-surface-container-low">
                <Image src={category.image} alt={category.alt} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw" className="object-cover transition-transform duration-surface-enter group-hover:scale-105" />
              </div>
              <div className="flex flex-1 items-center justify-between gap-2 p-3.5">
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">{category.title}</h3>
                  <p className="tabular-nums font-body text-label-md text-light-on-surface-variant">{category.count}</p>
                </div>
                <MdArrowForward className="text-[18px] text-light-primary transition-transform duration-state-change group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
