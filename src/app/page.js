"use client";

import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import Bio from "@/components/Bio";
import Labels from "@/components/Labels";
import SpotifyPlayer from "@/components/SpotifyPlayer";
import Gallery from "@/components/Gallery";
import Socials from "@/components/Socials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#050505] text-white antialiased font-sans overflow-hidden">
      
      {/* Imagem de Fundo Total — Acompanha o scroll */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none bg-repeat-y bg-top opacity-80"
        style={{ 
          backgroundImage: "url(/images/presskit-kougui-bg-top-3d.jpg)",
          backgroundSize: "100% auto"
        }}
      />

      {/* Película de contraste cinematográfica */}
      <div className="absolute inset-0 z-10 bg-black/40 pointer-events-none" />
      
      {/* Grid Centralizado com Entrada Animada em Cascata */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 w-full max-w-4xl mx-auto px-4 pt-16 md:pt-28 pb-28 flex flex-col gap-12 md:gap-16 items-center"
      >
        <Hero />
        <Bio />
        <Labels />
        <SpotifyPlayer />
        <Gallery />
        <Socials />
        <Footer />
      </motion.div>
    </main>
  );
}