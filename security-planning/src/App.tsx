import { useEffect, useState } from "react";
import { Hero } from "./components/Hero";
import { Offerings } from "./components/Offerings";
import { TerminalTeaser } from "./components/TerminalTeaser";
import { PilotForm } from "./components/PilotForm";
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

  const parallaxOffset = Math.min(scrollY * 0.05, 32);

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
        <PilotForm />
      </main>
      <SiteFooter />
    </>
  );
}