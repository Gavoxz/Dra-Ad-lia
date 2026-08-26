"use client";

import { motion } from "framer-motion";
import { MAPS_URL } from "@/lib/whatsapp";

const EASE = [0.16, 0.8, 0.24, 1] as const;

export function Location() {
  return (
    <section id="localizacao" className="bg-bone-2 py-[clamp(90px,13vw,150px)]">
      <div className="mx-auto max-w-[1320px] px-5 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <h2 className="font-serif font-normal text-[clamp(30px,4.2vw,50px)] leading-[1.1] mb-5">
              Seu atendimento começa aqui.
            </h2>
            <p className="text-[clamp(15px,1.5vw,17.5px)] text-ink-soft leading-relaxed max-w-[40ch] mb-7">
              Consultório em prédio próprio, com atendimento presencial.
              Toque no mapa para abrir a localização exata no Google Maps.
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-ink text-bone px-7 py-4 text-[13.5px] rounded-[1px] hover:bg-forest-2 transition-colors"
            >
              Abrir no Google Maps <span>→</span>
            </a>
          </motion.div>

          <motion.a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir localização no Google Maps"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="relative block aspect-[4/3.1] border border-ink overflow-hidden group"
            style={{
              backgroundImage:
                "linear-gradient(rgba(30,30,26,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(30,30,26,0.13) 1px, transparent 1px)",
              backgroundSize: "34px 34px",
              backgroundColor: "#F4F1E8",
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 50% 46%, rgba(64,82,71,0.1), transparent 60%)",
              }}
            />
            <div className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-full flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-forest shadow-[0_0_0_6px_rgba(64,82,71,0.16)]" />
              <div className="w-px h-[22px] bg-ink-faint" />
            </div>
            <div className="absolute left-5 bottom-5 bg-ink text-bone px-5 py-3.5 text-[13px] rounded-[1px] inline-flex items-center gap-2.5 group-hover:bg-forest-2 transition-colors">
              Abrir no Maps <span>→</span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
