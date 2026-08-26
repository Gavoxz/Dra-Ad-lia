"use client";

import { AnimatePresence, motion } from "framer-motion";
import { whatsappLink, INSTAGRAM_URL, INSTAGRAM_HANDLE } from "@/lib/whatsapp";

const LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#ortodontia", label: "Ortodontia" },
  { href: "#tratamentos", label: "Tratamentos" },
  { href: "#localizacao", label: "Localização" },
  { href: "#contato", label: "Contato" },
];

interface NavOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function NavOverlay({ open, onClose }: NavOverlayProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.16, 0.8, 0.24, 1] }}
          className="fixed inset-0 z-[99] bg-ink-deep flex flex-col justify-between px-6 md:px-16 py-24"
        >
          <nav className="flex flex-col mt-10">
            {LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={onClose}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.06, duration: 0.5 }}
                className="font-serif text-[clamp(34px,9vw,64px)] text-bone/90 hover:text-bone hover:pl-3 transition-all duration-300 py-2.5 border-b border-bone/10"
              >
                {link.label}
              </motion.a>
            ))}
          </nav>
          <div className="flex justify-between items-end flex-wrap gap-5">
            <a
              href={whatsappLink("main")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex bg-bone text-ink px-6 py-3.5 text-[13px] rounded-[1px]"
            >
              Agendar avaliação
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[12px] text-bone/60 hover:text-bone/90 transition-colors"
            >
              {INSTAGRAM_HANDLE}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
