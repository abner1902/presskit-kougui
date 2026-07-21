import { artist } from "@/data/artist";

export default function Mixes() {
  return (
    <section className="relative w-full bg-[#050505] py-24 px-6 z-10">
      <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-12 items-center">
        
        <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
          <div className="border border-white/10 bg-black/40 p-8 w-full max-w-sm rounded-none text-center space-y-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 block">Projeto</span>
            <h2 className="text-3xl font-black uppercase tracking-tight text-white">{artist.name}</h2>
            <p className="text-xs uppercase tracking-widest text-white/60">Live Set & Frequências</p>
            
            <div className="pt-6 mt-6 border-t border-white/5 space-y-1">
              <span className="text-[9px] uppercase tracking-[0.4em] text-zinc-500 block">Gênero / Vertente</span>
              <p className="text-sm font-medium tracking-wide text-white/90">Dark Psytrance / Forest</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 w-full">
          <div className="border border-white/10 bg-[#080808] p-2 rounded-none shadow-2xl">
            <div className="w-full bg-black/60 border border-white/5 p-6 flex flex-col justify-between min-h-[250px]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] bg-white/5 px-2 py-1 text-zinc-400 border border-white/10">
                  Latest Audio Ritual
                </span>
                <h3 className="text-lg font-bold uppercase tracking-wide text-white mt-4">
                  Torus Festival Live Mix
                </h3>
                <p className="text-xs text-zinc-500 tracking-wide mt-1">
                  Experimental Journey into Dark Atmospheres
                </p>
              </div>

              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <a 
                  href={artist.socials.soundcloud} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-black font-bold uppercase text-[11px] tracking-[0.2em] px-6 py-3 rounded-none hover:bg-zinc-200 transition">
                  Listen on SoundCloud
                </a>
                <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-mono">
                  BPM: 148 - 152
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}