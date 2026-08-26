"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";

const EASE = [0.16, 0.8, 0.24, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.28]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section
      id="topo"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-ink-deep"
    >
      <motion.div
        style={{ scale: imgScale, y: imgY }}
        className="absolute inset-0"
      >
        <Image
          src="/images/dra-adelia-hero.jpg"
          alt="Dra. Adélia Paula Barros, cirurgiã-dentista"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_18%]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/15 via-ink-deep/5 to-ink-deep/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-deep/55 via-ink-deep/0 to-transparent" />

      <div
        aria-hidden
        className="hidden md:flex absolute right-5 md:right-16 top-[120px] z-[2] flex-col items-center gap-3 [writing-mode:vertical-rl] font-mono text-[10px] tracking-[0.18em] uppercase text-bone/45"
      >
        <span>Role para explorar</span>
        <span className="w-px h-[60px] bg-gradient-to-b from-bone/45 to-transparent" />
      </div>

      <div className="relative z-[2] min-h-[100svh] flex flex-col justify-end px-5 md:px-16 pt-[120px] pb-16 max-w-[1320px] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          className="font-mono text-[11.5px] tracking-[0.16em] uppercase text-gold mb-5"
        >
          Cirurgiã-Dentista · Especialista em Ortodontia
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.35 }}
          className="font-serif font-normal text-[clamp(48px,8.4vw,116px)] leading-[0.92] tracking-[-0.015em] text-bone max-w-[16ch]"
        >
          Dra. Adélia
          <br />
          Paula <em className="italic font-light">Barros</em>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
          className="mt-10 flex flex-wrap items-end justify-between gap-8"
        >
          <p className="text-[clamp(15px,1.5vw,17.5px)] text-bone/70 max-w-[34ch] leading-relaxed">
            Cuidado clínico completo, com atenção próxima em cada etapa — da
            Ortodontia à odontologia geral.
          </p>
          <div className="flex flex-col items-start gap-4">
            <Button asChild variant="primary">
              <a href={whatsappLink("main")} target="_blank" rel="noopener noreferrer">
                Agendar uma avaliação <span>→</span>
              </a>
            </Button>
            <a
              href="#ortodontia"
              className="text-[12.5px] text-bone/70 border-b border-bone/20 pb-[2px] hover:text-bone hover:border-bone transition-colors"
            >
              Explorar a Ortodontia em 3D
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
