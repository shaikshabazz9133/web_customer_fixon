import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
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

      <div>
        <HeroCarousel />
      </div>

      <div>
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
