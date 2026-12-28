import { CTA } from "@/components/sections/CTA";
import { ClientTicker } from "@/components/sections/ClientTicker";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { ReelSection } from "@/components/sections/ReelSection";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ServiceExplorer } from "@/components/sections/ServiceExplorer";
import { Studio } from "@/components/sections/Studio";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientTicker />
      <SelectedWork />
      <ServiceExplorer />
      <ReelSection />
      <Studio />
      <Testimonials />
      <Process />
      <CTA />
    </>
  );
}
