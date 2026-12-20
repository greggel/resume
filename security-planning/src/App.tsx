import { useEffect, useState } from "react";
import { Hero } from "./components/Hero";
import { Offerings } from "./components/Offerings";
import { TerminalTeaser } from "./components/TerminalTeaser";
import { SampleReport } from "./components/SampleReport";
import { PilotForm } from "./components/PilotForm";
import { TrustSection } from "./components/TrustSection";
import { PricingHypothesis } from "./components/PricingHypothesis";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import "./styles/sections.css";

export default function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const parallaxOffset = Math.min(scrollY * 0.08, 48);

  return (
    <>
      <SiteHeader />
      <main>
        <div
          className="parallax-glow"
          style={{ transform: `translateY(${parallaxOffset}px)` }}
          aria-hidden
        />
        <Hero />
        <Offerings />
        <TerminalTeaser />
        <SampleReport />
        <PricingHypothesis />
        <TrustSection />
        <PilotForm />
      </main>
      <SiteFooter />
    </>
  );
}