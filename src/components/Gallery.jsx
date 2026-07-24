"use client";

import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    { src: "/images/kougui-action-01.jpg", alt: "Kougui Live Setup" },
    { src: "/images/kougui-action-02.jpg", alt: "Kougui Live Festival" },
    { src: "/images/kougui-action-03.jpg", alt: "Kougui Stage Owl" },
    { src: "/images/kougui-action-05.jpg", alt: "Kougui Vertical Shot" },
    { src: "/images/kougui-action-06.jpg", alt: "Kougui Wide Shot" },
    { src: "/images/kougui-action-07.jpg", alt: "Kougui Live Action 07" },
    { src: "/images/kougui-action-08.jpg", alt: "Kougui Live Action 08" },
    { src: "/images/kougui-action-09.jpg", alt: "Kougui Live Action 09" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="p-6 sm:p-8 bg-black/90 backdrop-blur-md w-full flex flex-col gap-6 rounded-2xl border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] hover:border-orange-500/30 transition-all duration-500"
    >
      
      {/* Cabeçalho */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400 font-bold border-l-2 border-orange-500 pl-3">
          Visual Evidence // Gallery
        </h3>
      </div>

      {/* Grid Organizado com Alturas Canônicas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 grid-flow-dense">
        
        {/* Foto 1 (Destaque Grande) */}
        <motion.div 
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-2 md:row-span-2 h-80 md:h-full min-h-75 relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950 group shadow-lg"
        >
          <img 
            src={images[0].src} 
            alt={images[0].alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>

        {/* Foto 2 */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className="h-55 relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950 group shadow-lg"
        >
          <img 
            src={images[1].src} 
            alt={images[1].alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </motion.div>

        {/* Foto 3 */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className="h-55 relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950 group shadow-lg"
        >
          <img 
            src={images[2].src} 
            alt={images[2].alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </motion.div>

        {/* Foto 5 (Vertical 1) */}
        <motion.div 
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3 }}
          className="md:row-span-2 h-80 md:h-full min-h-75 relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950 group shadow-lg"
        >
          <img 
            src={images[3].src} 
            alt={images[3].alt}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </motion.div>

        {/* Foto 6 */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className="h-55 relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950 group shadow-lg"
        >
          <img 
            src={images[4].src} 
            alt={images[4].alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </motion.div>

        {/* Foto 7 */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className="h-55 relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950 group shadow-lg"
        >
          <img 
            src={images[5].src} 
            alt={images[5].alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </motion.div>

        {/* Foto 8 */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className="h-55 relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950 group shadow-lg"
        >
          <img 
            src={images[6].src} 
            alt={images[6].alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </motion.div>

        {/* Foto 9 (Vertical - Ajustada para formato celular / object-contain ou center para nao cortar mal) */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className="h-72 md:h-80 relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950 group shadow-lg flex items-center justify-center"
        >
          <img 
            src={images[7].src} 
            alt={images[7].alt}
            className="w-full h-full object-contain bg-black/40 group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </motion.div>

      </div>
    </motion.div>
  );
}