"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { NavOverlay } from "@/components/layout/MobileMenu";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { OrthodonticsExperience } from "@/components/sections/OrthodonticsExperience";
import { Treatments } from "@/components/sections/Treatments";
import { Approach } from "@/components/sections/Approach";
import { Location } from "@/components/sections/Location";
import { Contact } from "@/components/sections/Contact";
import { whatsappLink } from "@/lib/whatsapp";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroHeight, setHeroHeight] = useState(0);
  const [showStickyCta, setShowStickyCta] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressBar = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  useEffect(() => {
    function update() {
      setHeroHeight(window.innerHeight);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    function onScroll() {
      setShowStickyCta(window.scrollY > window.innerHeight * 0.7);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: progressBar }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gold origin-left z-[101]"
      />

      <Header
        onMenuToggle={() => setMenuOpen((v) => !v)}
        menuOpen={menuOpen}
        darkZoneHeight={heroHeight}
      />
      <NavOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main>
        <Hero />
        <About />
        <OrthodonticsExperience />
        <Treatments />
        <Approach />
        <Location />
        <Contact />
      </main>

      <Footer />

      <div
        className="fixed left-3.5 right-3.5 bottom-3.5 z-[90] transition-transform duration-500 md:hidden"
        style={{ transform: showStickyCta ? "translateY(0)" : "translateY(140%)" }}
      >
        <a
          href={whatsappLink("aval")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2.5 bg-ink text-bone py-4 text-[13.5px] rounded-[2px] shadow-[0_20px_40px_-14px_rgba(0,0,0,0.4)]"
        >
          Agendar uma avaliação
        </a>
      </div>
    </>
  );
}
