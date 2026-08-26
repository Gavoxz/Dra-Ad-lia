"use client";

import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
}

/**
 * Aurora Background — adaptado à identidade da Dra. Adélia.
 * Paleta original (azul/índigo/violeta) substituída por
 * verde-mata (--forest-500), dourado envelhecido (--gold-300)
 * e osso (--bone-200). Opacidade e blur elevados para que o
 * efeito funcione como atmosfera discreta, nunca como protagonista.
 */
export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center transition-bg",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={cn(
            `
            [--white-gradient:repeating-linear-gradient(100deg,var(--white)_0%,var(--white)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--white)_16%)]
            [--aurora:repeating-linear-gradient(100deg,var(--forest-500)_6%,var(--gold-300)_14%,var(--bone-200)_20%,var(--forest-300)_26%,var(--forest-500)_32%)]
            [background-image:var(--white-gradient),var(--aurora)]
            [background-size:300%,_200%]
            [background-position:50%_50%,50%_50%]
            filter blur-[60px]
            after:content-[""] after:absolute after:inset-0
            after:[background-image:var(--white-gradient),var(--aurora)]
            after:[background-size:200%,_100%]
            after:animate-aurora
            after:[background-attachment:fixed]
            after:mix-blend-soft-light
            absolute -inset-[10px]
            opacity-[0.22]
            will-change-transform
            `,
            showRadialGradient &&
              `[mask-image:radial-gradient(ellipse_at_50%_0%,black_0%,var(--transparent)_72%)]`
          )}
        />
      </div>
      {children}
    </div>
  );
};
