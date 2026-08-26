import { whatsappLink, INSTAGRAM_URL, INSTAGRAM_HANDLE, MAPS_URL } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-bone py-14">
      <div className="mx-auto max-w-[1320px] px-5 md:px-16">
        <div className="flex flex-wrap justify-between items-start gap-8 pb-8 border-b border-bone/10">
          <div>
            <p className="font-serif text-[20px]">Adélia Paula Barros</p>
            <p className="text-[11.5px] text-bone/60 mt-1.5">
              Cirurgiã-dentista · Ortodontia e odontologia clínica
            </p>
          </div>
          <div className="flex gap-10 flex-wrap">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[9.5px] tracking-[0.1em] uppercase text-bone/40 mb-0.5">
                Navegação
              </span>
              <a href="#sobre" className="text-[12.5px] text-bone/80 hover:text-bone transition-colors">Sobre</a>
              <a href="#ortodontia" className="text-[12.5px] text-bone/80 hover:text-bone transition-colors">Ortodontia</a>
              <a href="#localizacao" className="text-[12.5px] text-bone/80 hover:text-bone transition-colors">Localização</a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[9.5px] tracking-[0.1em] uppercase text-bone/40 mb-0.5">
                Contato
              </span>
              <a href={whatsappLink("main")} target="_blank" rel="noopener noreferrer" className="text-[12.5px] text-bone/80 hover:text-bone transition-colors">WhatsApp</a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-[12.5px] text-bone/80 hover:text-bone transition-colors">{INSTAGRAM_HANDLE}</a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-[12.5px] text-bone/80 hover:text-bone transition-colors">Google Maps</a>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center flex-wrap gap-3 mt-6">
          <span className="text-[10.5px] text-bone/40">Ortodontia e odontologia clínica geral</span>
          <span className="text-[10.5px] text-bone/40">© {year} Adélia Paula Barros</span>
        </div>
      </div>
    </footer>
  );
}
