"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { whatsappLink } from "@/lib/whatsapp";

interface TreatmentItem {
  name: string;
  category: string;
  description: string;
}

const TREATMENTS: TreatmentItem[] = [
  { name: "Cirurgias", category: "Cirúrgico", description: "Procedimentos cirúrgicos odontológicos realizados com atenção individual a cada caso." },
  { name: "Implantes", category: "Reabilitação", description: "Reposição de dentes ausentes por meio de implantes odontológicos." },
  { name: "Tratamento de canal", category: "Endodontia", description: "Tratamento endodôntico voltado à preservação de dentes comprometidos." },
  { name: "Estética odontológica", category: "Estética", description: "Procedimentos voltados à harmonia e naturalidade do sorriso." },
  { name: "Clareamento", category: "Estética", description: "Clareamento dental realizado em consultório." },
  { name: "Próteses", category: "Reabilitação", description: "Reabilitação com próteses dentárias fixas ou removíveis." },
  { name: "Tratamento de bruxismo", category: "Funcional", description: "Acompanhamento e tratamento do bruxismo." },
  { name: "Limpeza", category: "Preventivo", description: "Profilaxia e manutenção da saúde bucal." },
];

export function Treatments() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="tratamentos" className="bg-bone py-[clamp(90px,13vw,150px)]">
      <div className="mx-auto max-w-[1320px] px-5 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 0.8, 0.24, 1] }}
          className="flex flex-wrap justify-between items-end gap-8 mb-16"
        >
          <h2 className="font-serif font-normal text-[clamp(32px,4.6vw,56px)] leading-[1.08] tracking-[-0.01em]">
            Cuidado clínico completo.
          </h2>
          <p className="text-[clamp(15px,1.5vw,17px)] text-ink-soft max-w-[36ch] leading-relaxed">
            Além da Ortodontia, a Dra. Adélia atua em diferentes frentes da
            odontologia clínica geral.
          </p>
        </motion.div>

        <div className="border-t border-ink/[0.13]">
          {TREATMENTS.map((item, i) => {
            const isActive = active === i;
            return (
              <div key={item.name} className="relative border-b border-ink/[0.13] overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isActive ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 0.8, 0.24, 1] }}
                  style={{ transformOrigin: "left" }}
                  className="absolute inset-0 bg-bone-2 pointer-events-none"
                />
                <button
                  onClick={() => setActive(isActive ? null : i)}
                  onMouseEnter={() => setActive(i)}
                  aria-expanded={isActive}
                  className="relative z-[1] w-full flex items-baseline gap-6 py-5 text-left"
                >
                  <span className="font-mono text-[12px] text-ink-faint min-w-[24px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-serif text-[clamp(21px,3vw,36px)] font-normal flex-1 transition-transform duration-500 ${
                      isActive ? "text-forest translate-x-2.5" : "text-ink"
                    }`}
                  >
                    {item.name}
                  </span>
                  <span
                    className={`hidden sm:inline font-mono text-[10.5px] tracking-[0.08em] uppercase text-ink-faint whitespace-nowrap transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {item.category}
                  </span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isActive ? "auto" : 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 0.8, 0.24, 1] }}
                  className="relative z-[1] overflow-hidden"
                >
                  <p className="text-[14.5px] text-ink-soft leading-relaxed pl-0 sm:pl-[50px] pb-5 max-w-[60ch]">
                    {item.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-end">
          <a
            href={whatsappLink("trat")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12.5px] text-ink-soft border-b border-ink/20 pb-[2px] hover:text-ink hover:border-ink transition-colors"
          >
            Conversar sobre um tratamento →
          </a>
        </div>
      </div>
    </section>
  );
}
