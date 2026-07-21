"use client";

export default function Socials() {
  return (
    <div className="p-6 sm:p-8 bg-black w-full flex flex-col gap-8 rounded-2xl border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] mt-6">
      
      {/* 1. LINKS COM ÍCONES E DOWNLOAD DO LOGO */}
      <div className="flex flex-col md:flex-row gap-6 justify-between items-stretch md:items-center border-b border-white/5 pb-6">
        
        {/* Redes Sociais com Ícones Padronizados */}
        <div className="flex items-center gap-3 flex-wrap">
          
          {/* Instagram */}
          <a 
            href="https://www.instagram.com/kougui_music/" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-2 bg-zinc-900/80 border border-white/5 px-4 py-2.5 rounded-xl font-mono text-xs tracking-wider text-zinc-400 hover:text-white hover:border-pink-500/50 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-500 transition-all duration-300 group"
          >
            <svg className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            INSTAGRAM
          </a>

          {/* Spotify */}
          <a 
            href="https://open.spotify.com/artist/1j0FWRvFUbfMcgv6jP8aCZ" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-2 bg-zinc-900/80 border border-white/5 px-4 py-2.5 rounded-xl font-mono text-xs tracking-wider text-zinc-400 hover:text-black hover:border-[#1DB954]/50 hover:bg-[#1DB954] transition-all duration-300 group"
          >
            <svg className="w-4 h-4 text-zinc-400 group-hover:text-black transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
            SPOTIFY
          </a>

          {/* SoundCloud — Novo Link Adicionado */}
          <a 
            href="https://soundcloud.com/user-980942696" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-2 bg-zinc-900/80 border border-white/5 px-4 py-2.5 rounded-xl font-mono text-xs tracking-wider text-zinc-400 hover:text-white hover:border-[#FF5500]/50 hover:bg-[#FF5500] transition-all duration-300 group"
          >
            <svg className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 15.5a2.5 2.5 0 0 0 2.5 2.5h15a2.5 2.5 0 0 0 2.5-2.5 2.44 2.44 0 0 0-1.23-2.12l-.77-.44v-1.44A4.5 4.5 0 0 0 15.5 7h-1.12A4.47 4.47 0 0 0 10 9.75 3.5 3.5 0 0 0 4.5 13v.55L4 13.73A2.46 2.46 0 0 0 2 15.5z" />
            </svg>
            SOUNDCLOUD
          </a>

          {/* YouTube — Link Atualizado */}
          <a 
            href="https://www.youtube.com/channel/UCMzWbyFfkvRUBr-b1-t3xUQ" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-2 bg-zinc-900/80 border border-white/5 px-4 py-2.5 rounded-xl font-mono text-xs tracking-wider text-zinc-400 hover:text-white hover:border-[#FF0000]/50 hover:bg-[#FF0000] transition-all duration-300 group"
          >
            <svg className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 7a2.4 2.4 0 0 0-2-2C19.3 4.7 12 4.7 12 4.7s-7.3 0-9 .3a2.4 2.4 0 0 0-2 2C.7 8.8.7 12 .7 12s0 3.2.3 5.3a2.4 2.4 0 0 0 2 2c1.7.3 9 .3 9 .3s7.3 0 9-.3a2.4 2.4 0 0 0 2-2c.3-2.1.3-5.3.3-5.3s0-3.2-.3-5.3z" />
              <polygon points="9.7 15 15.5 12 9.7 9 9.7 15" />
            </svg>
            YOUTUBE
          </a>

        </div>

        {/* Botão de Download do Logo */}
        <a 
          href="https://drive.google.com/drive/folders/1zVw9T5H3jeIUVSCrr28rm7FTjQxKL5hr" 
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-3 bg-orange-500 text-black px-5 py-3 rounded-xl font-mono text-xs font-bold tracking-widest hover:bg-orange-400 transition-all active:scale-95 text-center"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          DOWNLOAD LOGO & PHOTOS
        </a>
      </div>

      {/* 2. CONTATO / BOOKING DIRETO */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.4em] text-zinc-500 font-bold border-l-2 border-orange-500 pl-3">
            Booking & Contact
          </h3>
        </div>
        <div className="flex gap-4 w-full sm:w-auto">
          <a 
            href="https://wa.me/seunumeroaqui" 
            target="_blank" 
            rel="noreferrer" 
            className="flex-1 sm:flex-none text-center bg-zinc-900 hover:bg-zinc-800 border border-white/10 px-6 py-3 rounded-lg font-mono text-xs tracking-widest font-bold text-orange-500 transition-all"
          >
            WHATSAPP BOOKING
          </a>
        </div>
      </div>

    </div>
  );
}