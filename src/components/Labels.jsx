"use client";

import { motion } from "framer-motion";

export default function Labels() {
  const labels = [
    { name: "Agya Sounds", country: "Brasil", role: "Release Label" },
    { name: "Katayy Records", country: "Brasil", role: "Release Partner" },
    { name: "Dendro Music Tribe", country: "Índia", role: "International Label" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="p-6 sm:p-8 bg-black/90 backdrop-blur-md w-full flex flex-col gap-6 rounded-2xl border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] hover:border-orange-500/30 transition-all duration-500"
    >
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400 font-bold border-l-2 border-orange-500 pl-3">
          Record Labels // Affiliations
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {labels.map((label, index) => (
          <div key={index} className="bg-zinc-950 border border-white/5 p-4 rounded-xl flex flex-col gap-1">
            <span className="font-mono text-[10px] text-orange-500 tracking-widest uppercase">{label.country}</span>
            <h4 className="text-white font-bold tracking-wide uppercase text-sm">{label.name}</h4>
            <span className="text-zinc-500 text-xs font-mono">{label.role}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}