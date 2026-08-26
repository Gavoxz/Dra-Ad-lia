const PHONE = "5511996098819";

export const WHATSAPP_MESSAGES = {
  main: "Olá, Dra. Adélia! Conheci seu trabalho através do site e gostaria de saber mais sobre o atendimento e possibilidades de agendamento.",
  orto: "Olá, Dra. Adélia! Conheci seu trabalho pelo site e gostaria de saber mais sobre o tratamento ortodôntico e como funciona uma avaliação.",
  aval: "Olá, Dra. Adélia! Gostaria de agendar uma avaliação e conhecer melhor o atendimento.",
  trat: "Olá, Dra. Adélia! Vi no site que a senhora atua em diferentes áreas da odontologia e gostaria de conversar sobre um tratamento.",
} as const;

export type WhatsAppContext = keyof typeof WHATSAPP_MESSAGES;

export function whatsappLink(context: WhatsAppContext = "main"): string {
  const message = WHATSAPP_MESSAGES[context];
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

export const INSTAGRAM_URL =
  "https://www.instagram.com/apconsultorio_odontologico?igsi=aDJtY3FkZGhxOTlr";
export const INSTAGRAM_HANDLE = "@apconsultorio_odontologico";

export const MAPS_URL =
  "https://maps.google.com/maps/place//data=!4m2!3m1!1s0x94ced5870e19fb57:0x92677aded54ffa03?entry=s&sa=X&ved=2ahUKEwjNhebpuLeWAxV5GLkGHVIIHMIQ4kB6BAgEEAA&hl=pt";
