"use client";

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
        
        {/* Micro Switcher Layout Dark Tech */}
        <div className="flex bg-zinc-900/60 p-1 rounded border border-white/5 font-mono text-[10px]">
          <button 
            onClick={() => setLang("EN")}
            className={`px-3 py-1 rounded transition-all tracking-wider ${lang === "EN" ? "bg-orange-500 text-black font-bold" : "text-zinc-400 hover:text-white"}`}
          >
            EN
          </button>
          <button 
            onClick={() => setLang("PT")}
            className={`px-3 py-1 rounded transition-all tracking-wider ${lang === "PT" ? "bg-orange-500 text-black font-bold" : "text-zinc-400 hover:text-white"}`}
          >
            PT
          </button>
        </div>
      </div>
      
      {/* Lado Direito: Texto com base no estado */}
      <div className="w-full md:w-3/4 min-h-[140px]">
        {lang === "EN" ? (
          <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed tracking-wide text-justify">
            Jorge Bautista is a Colombian artist who started his musical journey heavily influenced by the raw energy of Drum 'n' Bass and Jungle—genres deeply characteristic of his early background. However, it was in the deep realms of Darkpsy and Forest music that he found his true calling, developing and producing this sound for many years. His music is a deep translation of spiritual and psychedelic experiences, deeply connecting ancestral sounds with a tribal touch, space textures, and aggressive experimental waves. KOUGUI is a psychedelic entity designed as a true ritual of frequencies, taking listeners through dark atmospheres and solid experimental soundscapes.
          </p>
        ) : (
          <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed tracking-wide text-justify">
            Jorge Bautista é um artista colombiano que iniciou sua jornada musical fortemente influenciado pela energia bruta do Drum 'n' Bass e Jungle — gêneros profundamente marcantes em sua bagagem inicial. No entanto, foi nos reinos profundos do Darkpsy e Forest music que ele encontrou sua verdadeira vocação, desenvolvendo e produzindo esse som por muitos anos. Sua música é uma tradução profunda de experiências espirituales e psicodélicas, conectando intimamente elementos ancestrais com um toque tribal, texturas espaciais e ondas experimentais agressivas. KOUGUI é uma entidade psicodélica projetada como um verdadeiro ritual de frequências, conduzindo os ouvintes através de atmosferas densas e paisagens sonoras experimentais sólidas.
          </p>
        )}
      </div>
    </div>
  );
}