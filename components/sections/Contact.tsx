"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { whatsappLink, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/whatsapp";

const EASE = [0.16, 0.8, 0.24, 1] as const;

export function Contact() {
  return (
    <section id="contato" className="bg-bone py-[clamp(90px,13vw,150px)]">
      <div className="mx-auto max-w-[1320px] px-5 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-16 items-end">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <p className="flex items-center gap-2.5 font-mono text-[11.5px] tracking-[0.16em] uppercase text-forest mb-5">
              <span className="w-6 h-px bg-forest" />
              Contato
            </p>
            <h2 className="font-serif font-normal text-[clamp(34px,5vw,60px)] leading-[1.05] mb-5">
              Fale com a Dra. Adélia. <em className="italic font-light text-forest">Diretamente.</em>
            </h2>
            <p className="text-[clamp(15px,1.5vw,17px)] text-ink-soft leading-relaxed max-w-[42ch] mb-9">
              Envie uma mensagem para entender como funciona o atendimento e
              as possibilidades de avaliação.
            </p>
            <Button asChild variant="primary" className="bg-ink text-bone hover:bg-forest-2">
              <a href={whatsappLink("aval")} target="_blank" rel="noopener noreferrer">
                Agendar uma avaliação <span>→</span>
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="border border-ink/[0.13] p-7"
          >
            <div className="flex justify-between items-center py-3.5 border-b border-ink/[0.13]">
              <span className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-ink-faint">WhatsApp</span>
              <a href={whatsappLink("main")} target="_blank" rel="noopener noreferrer" className="text-[14px] text-ink hover:text-forest transition-colors">
                +55 11 99609-8819
              </a>
            </div>
            <div className="flex justify-between items-center py-3.5 border-b border-ink/[0.13]">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex justify-between items-center w-full">
                <span className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-ink-faint">Instagram</span>
                <span className="text-[14px] text-ink hover:text-forest transition-colors">{INSTAGRAM_HANDLE}</span>
              </a>
            </div>
            <div className="flex justify-between items-center py-3.5">
              <span className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-ink-faint">Especialidade</span>
              <span className="text-[14px] text-ink">Ortodontia</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
