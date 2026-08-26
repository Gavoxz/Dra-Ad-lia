"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onMenuToggle: () => void;
  menuOpen: boolean;
  darkZoneHeight?: number;
}

export function Header({ onMenuToggle, menuOpen, darkZoneHeight = 0 }: HeaderProps) {
  const [onDark, setOnDark] = useState(true);

  useEffect(() => {
    function onScroll() {
      setOnDark(window.scrollY < darkZoneHeight * 0.86);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [darkZoneHeight]);

  const textColor = onDark && !menuOpen ? "text-bone" : "text-ink";

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 0.8, 0.24, 1] }}
      className="fixed top-0 left-0 right-0 z-[100] py-6"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-16 flex items-center justify-between">
        <a
          href="#topo"
          className={cn(
            "font-serif text-[15.5px] tracking-wide transition-colors duration-500",
            textColor
          )}
        >
          Adélia Paula Barros
        </a>
        <button
          onClick={onMenuToggle}
          aria-expanded={menuOpen}
          aria-label="Abrir menu"
          className={cn(
            "flex items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-500",
            textColor
          )}
        >
          <span className="hidden sm:inline">{menuOpen ? "Fechar" : "Menu"}</span>
          <span className="relative block h-[1px] w-[22px] bg-current">
            <span className="absolute left-0 top-[5px] block h-[1px] w-[14px] bg-current" />
          </span>
        </button>
      </div>
    </motion.header>
  );
}
