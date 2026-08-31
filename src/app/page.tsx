import Hero from "@/components/Hero";
import Experiences from "@/components/Experiences";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Experiences />
      <HowItWorks />
      <About />
      <Testimonials />
      <FAQ />
      <CTA />
    </main>
  );
}