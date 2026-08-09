import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Philosophy } from "@/components/sections/Philosophy";
import { MeetMrPerfect } from "@/components/sections/MeetMrPerfect";
import { Product } from "@/components/sections/Product";
import { Trust } from "@/components/sections/Trust";
import { VideoTestimonials } from "@/components/sections/VideoTestimonials";
import { Counselling } from "@/components/sections/Counselling";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { StickyCta } from "@/components/StickyCta";

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <VideoTestimonials />
        <Problem />
        <Philosophy />
        <MeetMrPerfect />
        <Product />
        <Trust />
        <Counselling />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
