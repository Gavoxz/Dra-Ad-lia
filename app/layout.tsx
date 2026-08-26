import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dra. Adélia Paula Barros | Ortodontia e Odontologia",
  description:
    "Dra. Adélia Paula Barros, cirurgiã-dentista especialista em Ortodontia, com atuação em odontologia clínica geral.",
  openGraph: {
    title: "Dra. Adélia Paula Barros | Ortodontia e Odontologia",
    description:
      "Cirurgiã-dentista especialista em Ortodontia. Cuidado clínico completo, atendimento próximo.",
    type: "website",
    images: ["/images/dra-adelia-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable} ${spaceMono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
