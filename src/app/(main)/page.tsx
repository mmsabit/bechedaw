import AIShoppingAssistant from "@/components/home/AIShoppingAssistant";
import BecomeSellerCTA from "@/components/home/BecomeSellerCTA";
import FeaturedListings from "@/components/home/FeaturedListings";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
// import PopularCategories from "@/components/home/PopularCategories";
import Testimonials from "@/components/home/Testimonials";
import WhyBechedaw from "@/components/home/WhyBechedaw";

export default function Home() {
  return (
    <>
      <HeroSection />
      {/* <PopularCategories /> */}
      <FeaturedListings />
      <WhyBechedaw />
      <HowItWorks />
      <AIShoppingAssistant />
      <Testimonials />
      <BecomeSellerCTA />
    </>
  );
}
