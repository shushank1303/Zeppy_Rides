import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { WhyZeppy } from "@/components/sections/WhyZeppy";

const Mission = dynamic(
  () => import("@/components/sections/Mission").then((m) => m.Mission),
  { loading: () => <SectionPlaceholder /> }
);
const Features = dynamic(
  () => import("@/components/sections/Features").then((m) => m.Features),
  { loading: () => <SectionPlaceholder /> }
);
const Stats = dynamic(
  () => import("@/components/sections/Stats").then((m) => m.Stats),
  { loading: () => <SectionPlaceholder short /> }
);
const HowItWorks = dynamic(
  () => import("@/components/sections/HowItWorks").then((m) => m.HowItWorks),
  { loading: () => <SectionPlaceholder /> }
);
const Safety = dynamic(
  () => import("@/components/sections/Safety").then((m) => m.Safety),
  { loading: () => <SectionPlaceholder /> }
);
const AppPreview = dynamic(
  () => import("@/components/sections/AppPreview").then((m) => m.AppPreview),
  { loading: () => <SectionPlaceholder /> }
);
const Testimonials = dynamic(
  () =>
    import("@/components/sections/Testimonials").then((m) => m.Testimonials),
  { loading: () => <SectionPlaceholder /> }
);
const Waitlist = dynamic(
  () => import("@/components/sections/Waitlist").then((m) => m.Waitlist),
  { loading: () => <SectionPlaceholder /> }
);

function SectionPlaceholder({ short }: { short?: boolean }) {
  return (
    <div
      className={`section-dark ${short ? "min-h-[200px]" : "min-h-[400px]"}`}
      aria-hidden
    />
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <WhyZeppy />
        <Mission />
        <Features />
        <Stats />
        <HowItWorks />
        <Safety />
        <AppPreview />
        <Testimonials />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
