"client";

import { useState } from "react";

export default function Bio() {
  const [lang, setLang] = useState("EN");

  return (
    <div className="p-8 sm:p-12 bg-black w-full flex flex-col md:flex-row gap-8 items-start rounded-2xl border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] mt-6">
      
      {/* Lado Esquerdo: Título + Botoes de Controle de Idioma */}
      <div className="w-full md:w-1/4 shrink-0 flex flex-row md:flex-col justify-between md:justify-start items-center md:items-start gap-4">
        <h2 className="font-mono text-xs uppercase tracking-[0.4em] text-zinc-500 font-bold border-l-2 border-orange-500 pl-3">
          Biography
        </h2>
        
        {/* Micro Switcher Layout Dark Tech (EN / PT / ES) */}
        <div className="flex bg-zinc-900/60 p-1 rounded border border-white/5 font-mono text-[10px] gap-1">
          <button 
            onClick={() => setLang("EN")}
            className={`px-2.5 py-1 rounded transition-all tracking-wider ${lang === "EN" ? "bg-orange-500 text-black font-bold" : "text-zinc-400 hover:text-white"}`}
          >
            EN
          </button>
          <button 
            onClick={() => setLang("PT")}
            className={`px-2.5 py-1 rounded transition-all tracking-wider ${lang === "PT" ? "bg-orange-500 text-black font-bold" : "text-zinc-400 hover:text-white"}`}
          >
            PT
          </button>
          <button 
            onClick={() => setLang("ES")}
            className={`px-2.5 py-1 rounded transition-all tracking-wider ${lang === "ES" ? "bg-orange-500 text-black font-bold" : "text-zinc-400 hover:text-white"}`}
          >
            ES
          </button>
        </div>
      </div>
      
      {/* Lado Direito: Texto com base no estado selecionado */}
      <div className="w-full md:w-3/4 min-h-[140px]">
        {lang === "EN" && (
          <p className="text-zinc-200 text-sm sm:text-base font-light leading-relaxed tracking-wide text-justify">
            Originating from Bogotá, Colombia, and currently based in Brazil, Jorge Bautista began his musical journey immersed in the raw energy of Drum 'n' Bass and Jungle. Over time, that structural intensity evolved into a deeper calling, drawing profound inspiration from the cosmovision of the Kogui people—guardians of the sacred Sierra Nevada de Santa Marta. As the founder and organizer of Torus Festival, he is deeply committed to shaping the underground culture. KOUGUI is a psychedelic entity shaped as a true frequency ritual, delivering a dense, highly complex, and danceable sound driven by dark, obscure sonic landscapes and aggressive experimental waves.
          </p>
        )}

        {lang === "PT" && (
          <p className="text-zinc-200 text-sm sm:text-base font-light leading-relaxed tracking-wide text-justify">
            Natural de Bogotá, Colômbia, e atualmente baseado no Brasil, Jorge Bautista iniciou sua jornada musical imerso na energia do Drum 'n' Bass e do Jungle. Com o tempo, essa intensidade estrutural evoluiu para uma vocação mais profunda, encontrando forte inspiração na cosmovisão do povo Kogui — guardiões da sagrada Sierra Nevada de Santa Marta. Como fundador e organizador do Torus Festival, ele atua ativamente moldando e fortalecendo a cultura underground. KOUGUI é uma entidade psicodélica moldada como um verdadeiro ritual de frequências, entregando um som denso, altamente complexo e dançante, impulsionado por paisagens sonoras sombrias, obscuras e ondas experimentais agressivas.
          </p>
        )}

        {lang === "ES" && (
          <p className="text-zinc-200 text-sm sm:text-base font-light leading-relaxed tracking-wide text-justify">
            Originario de Bogotá, Colombia, y radicado actualmente en Brasil, Jorge Bautista comenzó su viaje musical inmerso en la energía cruda del Drum 'n' Bass y el Jungle. Con el tiempo, esa intensidad estructural evolucionó hacia una vocación más profunda, encontrando gran inspiración en la cosmovisión del pueblo Kogui —guardianes de la sagrada Sierra Nevada de Santa Marta—. Como fundador y organizador de Torus Festival, desempeña un papel clave en la construcción de la cultura underground. KOUGUI es una entidad psicodélica moldeada como un auténtico ritual de frecuencias, que ofrece un sonido denso, altamente complejo y bailable, impulsado por paisajes sonoros sombríos y oscuros junto a ondas experimentales agresivas.
          </p>
        )}
      </div>
    </div>
  );
}