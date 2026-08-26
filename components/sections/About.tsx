"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const EASE = [0.16, 0.8, 0.24, 1] as const;
const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

export function About() {
  return (
    <section id="sobre" className="bg-bone py-[clamp(90px,13vw,150px)]">
      <div className="mx-auto max-w-[1320px] px-5 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-[0.82fr_1.18fr] gap-10 md:gap-16 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="relative max-w-[380px] md:max-w-none mx-auto"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] shadow-[0_44px_90px_-40px_rgba(17,17,15,0.32)]">
              <Image
                src="/images/dra-adelia-close.jpg"
                alt="Retrato em close da Dra. Adélia Paula Barros"
                fill
                sizes="(max-width: 768px) 90vw, 40vw"
                className="object-cover object-[50%_18%]"
              />
            </div>
            <div className="absolute -bottom-5 -right-4 md:-right-5 bg-ink text-bone px-5 py-4 font-mono text-[10.5px] tracking-[0.08em] uppercase max-w-[190px] leading-relaxed">
              Ortodontia &amp; odontologia clínica geral
            </div>
          </motion.div>

          <div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex items-center gap-2.5 font-mono text-[11.5px] tracking-[0.16em] uppercase text-forest mb-5"
            >
              <span className="w-6 h-px bg-forest" />A profissional
            </motion.p>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="font-serif font-normal text-[clamp(30px,4.2vw,50px)] leading-[1.1] tracking-[-0.01em] mb-6"
            >
              Dra. Adélia Paula Barros
            </motion.h2>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="space-y-4"
            >
              <p className="text-[clamp(16px,1.6vw,18.5px)] leading-relaxed text-ink-soft max-w-[50ch]">
                <strong className="text-ink font-semibold">
                  Formada há quinze anos
                </strong>
                , a Dra. Adélia Paula Barros é especialista em Ortodontia e
                também atua em diferentes áreas da odontologia clínica geral.
              </p>
              <p className="text-[clamp(16px,1.6vw,18.5px)] leading-relaxed text-ink-soft max-w-[50ch]">
                Acompanha cada paciente de perto, do primeiro contato ao
                resultado do tratamento — com atenção construída ao longo de
                toda a carreira.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
