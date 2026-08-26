"use client";

import { motion } from "framer-motion";

export function Approach() {
  return (
    <section className="bg-ink-deep text-bone py-[clamp(100px,15vw,180px)]">
      <div className="mx-auto max-w-[920px] px-5 md:px-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 0.8, 0.24, 1] }}
          className="font-serif font-light italic text-[clamp(24px,3.6vw,42px)] leading-[1.4]"
        >
          Cada tratamento é acompanhado de perto — da{" "}
          <span className="not-italic text-gold">Ortodontia</span> à
          odontologia clínica geral — com atenção que se adapta ao que cada
          fase pede.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 0.8, 0.24, 1], delay: 0.15 }}
          className="font-mono text-[11px] tracking-[0.1em] uppercase text-bone/45 mt-9"
        >
          Dra. Adélia Paula Barros
        </motion.p>
      </div>
    </section>
  );
}
