import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HeroCarousel from "@/components/HeroCarousel";
import SaveTheDate from "@/components/SaveTheDate";
import ThanksgivingFoodDrive2026 from "@/components/ThanksgivingFoodDrive2026";
import Diwali2026 from "@/components/Diwali2026";
import IndiaDayParade from "@/components/IndiaDayParade";
import Freedom250 from "@/components/Freedom250";
import Sept11Remembrance from "@/components/Sept11Remembrance";
import SocialCarousel from "@/components/SocialCarousel";
import About from "@/components/About";
import Events from "@/components/Events";
import SocialFeed from "@/components/SocialFeed";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HeroCarousel />
      <SaveTheDate />
      <ThanksgivingFoodDrive2026 />
      <Diwali2026 />
      <IndiaDayParade />
      <Freedom250 />
      <Sept11Remembrance />
      <SocialCarousel />
      <About />
      <Events />
      <SocialFeed />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}
