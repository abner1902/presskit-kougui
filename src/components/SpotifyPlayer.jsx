export default function SpotifyPlayer() {
    return (
      <div className="p-6 sm:p-8 bg-black w-full flex flex-col gap-6 rounded-2xl border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] mt-6">
        
        {/* Cabeçalho Técnico da Seção */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.4em] text-zinc-500 font-bold border-l-2 border-orange-500 pl-3">
            Audio Transmission // Spotify Profile
          </h2>
          <span className="font-mono text-[10px] text-zinc-600 uppercase tracking-widest hidden sm:inline">
            // Embedded Player
          </span>
        </div>
  
        {/* Container do Iframe ajustado para o formato compacto (height: 152) */}
        <div className="w-full bg-[#040404] p-2 rounded-xl border border-white/5">
          <iframe
            src="https://open.spotify.com/embed/artist/1j0FWRvFUbfMcgv6jP8aCZ?utm_source=generator&si=e47cc91f6b104d00&theme=0"
            width="100%"
            height="152"
            frameBorder="0"
            allowFullScreen=""
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-lg bg-black"
          />
        </div>
      </div>
    );
  }