"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { whatsappLink } from "@/lib/whatsapp";

// O Canvas do React Three Fiber depende de WebGL/DOM — nunca deve
// renderizar no servidor.
const DentalArchScene = dynamic(
  () => import("@/components/three/DentalArchScene").then((m) => m.DentalArchScene),
  { ssr: false }
);

function useWebGLSupport() {
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setSupported(!!gl);
    } catch {
      setSupported(false);
    }
  }, []);
  return supported;
}

export function OrthodonticsExperience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const webglSupported = useWebGLSupport();
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState(0); // 0: nada revelado · 1: kicker+título · 2: copy+cta · 3: hint

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const scrollRotation = useTransform(scrollYProgress, [0.35, 0.85], [0, 0.9]);

  useMotionValueEvent(scrollYProgress, "change", (p: number) => {
    let next = 0;
    if (p > 0.5) next = 3;
    else if (p > 0.12) next = 2;
    else if (p > 0.02) next = 1;
    setStage((prev) => (prev === next ? prev : next));
  });

  const showFallback = webglSupported === false;

  return (
    <section id="ortodontia" ref={trackRef} className="relative bg-ink-deep" style={{ height: "230vh" }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden flex items-center">
        {/*
          Aurora Background — única aparição no site, aqui e apenas aqui,
          como atmosfera por trás da experiência 3D. Opacidade e blur já
          vêm reduzidos no componente adaptado (ver components/ui/aurora-background.tsx);
          showRadialGradient=false porque a própria cena 3D já concentra
          o foco visual no centro.
        */}
        <AuroraBackground
          aria-hidden
          showRadialGradient={false}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <span />
        </AuroraBackground>

        <div className="absolute inset-0">
          {webglSupported === null && (
            <div className="absolute inset-0 flex items-center justify-center font-mono text-[11px] tracking-[0.12em] uppercase text-bone/40">
              <span className="inline-block w-[5px] h-[5px] rounded-full bg-gold mr-2.5 animate-pulse" />
              Preparando a experiência
            </div>
          )}

          {webglSupported === true && (
            <DentalArchScene
              introProgress={scrollYProgress}
              scrollRotation={scrollRotation}
              reducedMotion={!!prefersReducedMotion}
            />
          )}

          {showFallback && (
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 400 240" fill="none" className="w-[60%] max-w-[420px] h-auto">
                <path
                  d="M30 200 Q 200 20 370 200"
                  fill="none"
                  stroke="rgba(244,241,232,0.5)"
                  strokeWidth="1"
                />
                {[30, 106, 200, 294, 370].map((cx, i) => (
                  <circle key={i} cx={cx} cy={[200, 88, 46, 88, 200][i]} r="3.5" fill="#A18A5A" />
                ))}
              </svg>
              <span className="absolute bottom-[18%] left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.1em] uppercase text-bone/40 whitespace-nowrap">
                Arcada em Ortodontia
              </span>
            </div>
          )}
        </div>

        {!prefersReducedMotion && stage >= 3 && !showFallback && (
          <div className="absolute left-1/2 bottom-[26px] -translate-x-1/2 font-mono text-[10px] tracking-[0.14em] uppercase text-bone/45 z-[3] pointer-events-none">
            Arraste para explorar · Ortodontia
          </div>
        )}

        <div className="relative z-[3] w-full pointer-events-none">
          <div className="mx-auto max-w-[1320px] px-5 md:px-16 flex flex-col h-[100svh] justify-between pt-[110px] pb-14">
            <div>
              <p
                className="font-mono text-[11.5px] tracking-[0.18em] uppercase text-gold transition-all duration-700"
                style={{
                  opacity: stage >= 1 ? 1 : 0,
                  transform: stage >= 1 ? "translateY(0)" : "translateY(14px)",
                }}
              >
                Especialidade principal
              </p>
              <h3
                className="font-serif font-normal text-[clamp(46px,8vw,108px)] leading-[0.94] text-bone mt-3.5 transition-all duration-700"
                style={{
                  opacity: stage >= 1 ? 1 : 0,
                  transform: stage >= 1 ? "translateY(0)" : "translateY(20px)",
                }}
              >
                Ortodontia
              </h3>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-8">
              <div
                className="max-w-[38ch] transition-all duration-700"
                style={{
                  opacity: stage >= 2 ? 1 : 0,
                  transform: stage >= 2 ? "translateY(0)" : "translateY(16px)",
                }}
              >
                <p className="text-[clamp(15px,1.5vw,17.5px)] text-bone/70 leading-relaxed">
                  Alinhamento é também cuidado em longo prazo. A Dra. Adélia
                  acompanha cada tratamento de perto, do início ao resultado.
                </p>
              </div>
              <div
                className="pointer-events-auto transition-all duration-700"
                style={{
                  opacity: stage >= 2 ? 1 : 0,
                  transform: stage >= 2 ? "translateY(0)" : "translateY(16px)",
                }}
              >
                <Button asChild variant="dark">
                  <a href={whatsappLink("orto")} target="_blank" rel="noopener noreferrer">
                    Conversar sobre Ortodontia <span>→</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
