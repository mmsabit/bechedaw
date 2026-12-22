import Image from "next/image";
import { MdStar } from "react-icons/md";

const testimonials = [
  { quote: "Bought a Canon DSLR from a verified seller in Banani. The condition matched every photo and the payment process felt completely safe.", image: "/images/image_12.png", name: "Farhana Yasmin", role: "Verified Buyer" },
  { quote: "Sold my study desk and monitor within two days of listing. Much cleaner and more respectful than dealing with random social media DMs.", image: "/images/image_10.png", name: "Mahmudul Hasan", role: "Verified Seller" },
  { quote: "The AI assistant helped me compare three laptops in my budget right here in Uttara. Saved me hours of scrolling.", image: "/images/image_14.png", name: "Tahmina Akter", role: "Verified Buyer" },
];

export default function Testimonials() {
  return (
    <section className="border-t border-light-outline-variant bg-light-surface py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">What Our Community Says</h2>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="flex h-full flex-col justify-between gap-4 rounded-md border border-light-outline-variant bg-light-background p-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-0.5 text-accent" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, index) => <MdStar key={index} className="text-[18px]" aria-hidden="true" />)}
                </div>
                <p className="text-pretty font-body text-body-md text-light-on-surface">{testimonial.quote}</p>
              </div>
              <header className="flex items-center gap-3 border-t border-light-outline-variant pt-3">
                <Image src={testimonial.image} alt={testimonial.name} width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover" />
                <div><h3 className="font-title text-label-lg text-light-on-surface">{testimonial.name}</h3><p className="font-body text-label-sm text-light-primary">{testimonial.role}</p></div>
              </header>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
