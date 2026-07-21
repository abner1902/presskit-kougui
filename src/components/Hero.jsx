"use client";

import Image from "next/image";
import { artist } from "@/data/artist";
import { motion } from "framer-motion";
import React from "react";

// Componente de Gradiente Animado integrado
function GradientText({
    children,
    className = "",
    colors = ["#ffaa40", "#ff5500", "#ffaa40"],
    animationSpeed = 6,
    showBorder = false,
}) {
    const gradientKeyframes = `
    @keyframes gradient-anim {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    `;

    const gradientStyle = {
        backgroundImage: `linear-gradient(to right, ${colors.join(", ")})`,
        backgroundSize: "300% 100%",
        animation: `gradient-anim ${animationSpeed}s linear infinite`,
    };

    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: gradientKeyframes }} />
            <div className={`relative inline-flex items-center justify-center overflow-hidden ${className}`}>
                <div
                    className="inline-block relative z-10 text-transparent bg-cover"
                    style={{
                        ...gradientStyle,
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                    }}
                >
                    {children}
                </div>
            </div>
        </>
    );
}

export default function Hero() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-4xl bg-black border border-white/10 rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden h-auto"
    >
      
      {/* Foto do Artista acompanhando os cantos arredondados do topo */}
      <div className="relative w-full aspect-video sm:max-h-[460px] overflow-hidden border-b border-white/10">
        <Image 
          src={artist.gallery[3]} 
          alt={artist.name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 896px"
          className="object-cover contrast-[1.1] brightness-90 scale-125 object-[50%_45%]"
        />
      </div>

      {/* Info do Artista — Duas linhas, contraste de fontes e leitura confortável */}
      <div className="p-8 sm:p-12 text-center flex flex-col items-center border-b border-white/10">
        
        {/* Bloco OFFICIAL PRESS KIT */}
        <div className="font-mono text-xl sm:text-2xl uppercase tracking-[0.5em] text-zinc-400 font-bold mb-6 leading-relaxed flex flex-col items-center">
          <span>Official</span>
          <span className="text-zinc-500 font-medium">Press Kit</span>
        </div>
        
        {/* Nome do Artista com Gradiente Animado e a Bandeira da Colômbia */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 flex-wrap">
          <h1 className="text-6xl sm:text-8xl font-black uppercase tracking-tighter leading-none">
            <GradientText colors={["#ffffff", "#ff7300", "#ffaa40", "#ffffff"]} animationSpeed={5}>
              {artist.name}
            </GradientText>
          </h1>
          <span className="text-4xl sm:text-6xl select-none leading-none transform translate-y-[-2px] sm:translate-y-[-6px]">
            🇨🇴
          </span>
        </div>
        
        {/* Badge Industrial / Tech para a Tagline */}
        <div className="mt-8 flex justify-center">
          <div className="bg-zinc-900/40 border border-white/5 px-8 py-3 rounded-md backdrop-blur-sm flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <p className="font-mono text-base sm:text-lg uppercase tracking-[0.35em] text-zinc-300 font-bold leading-none select-none">
              {artist.tagline}
            </p>
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Player do YouTube Oficial */}
      <div className="p-6 sm:p-8 bg-[#040404] w-full">
        <div className="relative w-full aspect-video border border-white/10 bg-black rounded-lg overflow-hidden">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/3K4oqTNyJX4"
            title="Kougui Live @ Pulsar Festival 2026"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 text-center mt-4 font-mono font-medium">
          Kougui Live @ Pulsar Festival 2026
        </p>
      </div>

    </motion.div>
  );
}