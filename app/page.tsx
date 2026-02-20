import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import FloatingBookingCard from "@/components/FloatingBookingCard";
import ServicesSection from "@/components/ServicesSection";
import HowItWorks from "@/components/HowItWorks";
import CustomerReviews from "@/components/CustomerReviews";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <div id="booking" className="relative pb-32 md:pb-28">
        <HeroCarousel />
        <FloatingBookingCard />
      </div>

      <div className="mt-24 md:mt-32">
        <ServicesSection />
        <HowItWorks />
        <CustomerReviews />
        <WhyChooseUs />
        <AboutSection />
        <ContactSection />
      </div>

      <Footer />
    </main>
  );
}
