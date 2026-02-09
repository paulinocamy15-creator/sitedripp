import Navbar from "@/components/sections/navbar";
import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import CommunityBanner from "@/components/sections/community-banner";
import Clients from "@/components/sections/clients";
import CreatorsCTA from "@/components/sections/creators-cta";
import ContactSection from "@/components/sections/contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CommunityBanner />
        <Clients />
        <CreatorsCTA />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
