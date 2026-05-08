import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhoIsThisFor from "@/components/WhoIsThisFor";
import Programs from "@/components/Programs";
import Differentiators from "@/components/Differentiators";
import Certifications from "@/components/Certifications";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WhoIsThisFor />
        <Programs />
        <Differentiators />
        <Certifications />
        <CTASection />
      </main>
      <Footer />
      <StickyBottomBar />
    </>
  );
}
