import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import RoomsSection from "@/components/RoomsSection";
import ServicesSection from "@/components/ServicesSection";
import BlogsSection from "@/components/BlogsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-white font-sans">
      <HeroSection />
      <AboutSection />
      <RoomsSection />
      <ServicesSection />
      <BlogsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
