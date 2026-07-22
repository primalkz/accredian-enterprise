import CatFramework from "@/components/CatFramework";
import CtaBanner from "@/components/CtaBanner";
import Domains from "@/components/Domains";
import Edge from "@/components/Edge";
import { EnquiryProvider } from "@/components/EnquiryProvider";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import Partners from "@/components/Partners";
import Segmentation from "@/components/Segmentation";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import WhoShouldJoin from "@/components/WhoShouldJoin";

export default function Home() {
  return (
    <EnquiryProvider>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Partners />
        <Edge />
        <Domains />
        <Segmentation />
        <WhoShouldJoin />
        <CatFramework />
        <HowItWorks />
        <Faq />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
    </EnquiryProvider>
  );
}
