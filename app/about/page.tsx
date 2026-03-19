'use client'

import Link from "next/link";
import ParticlesBackground from "../components/ParticlesBackground";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-400 selection:bg-blue-500/30 selection:text-blue-200 py-20 px-6 relative overflow-hidden">
      <ParticlesBackground />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <section className="mb-20">
          <div className="mb-6 inline-block px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-[10px] font-bold tracking-widest uppercase">
            The Creator
          </div>
          <h1 className="text-6xl font-black text-white mb-6 tracking-tighter">
            I'm <span className="text-blue-500">Rashmika</span>.
          </h1>
          <p className="text-xl leading-relaxed text-zinc-300 max-w-2xl font-medium">
            A specialized video editor and motion designer at <span className="text-blue-400 font-bold">r.edits</span> dedicated to 
            transforming raw footage into high-impact visual stories. 
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          <div className="md:col-span-2 p-8 bg-zinc-900/40 border border-white/5 backdrop-blur-xl rounded-[2.5rem] hover:border-blue-500/30 transition-all duration-500">
            <h3 className="text-white font-bold mb-3 uppercase tracking-tight text-xs">The Philosophy</h3>
            <p className="text-sm leading-relaxed text-zinc-400">
              Editing isn't just about cutting clips; it's about controlling the viewer's 
              heartbeat. Every frame at <span className="text-blue-500/80 italic">r.edits</span> is intentional.
            </p>
          </div>
          
          <div className="p-8 bg-blue-600/5 border border-blue-500/20 backdrop-blur-xl rounded-[2.5rem] flex flex-col justify-center items-center text-center group transition-all duration-500 hover:bg-blue-600/10">
            <h3 className="text-blue-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">Experience</h3>
            <p className="text-5xl font-black text-white tracking-tighter group-hover:scale-110 transition-transform">4+</p>
            <p className="text-[10px] uppercase tracking-widest mt-1 text-zinc-500 font-bold">Years Crafting</p>
          </div>

          <div className="p-8 bg-zinc-900/40 border border-white/5 backdrop-blur-xl rounded-[2.5rem]">
            <h3 className="text-white font-bold mb-4 uppercase tracking-tight text-[10px]">Toolkit</h3>
            <div className="flex flex-wrap gap-2">
              {['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Blender'].map((tool) => (
                <span key={tool} className="text-[10px] font-bold px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 p-8 bg-zinc-900/40 border border-white/5 backdrop-blur-xl rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-bold mb-1 italic">Collaborate with r.edits</h3>
              <p className="text-sm text-zinc-500 uppercase tracking-widest text-[10px] font-bold">Worldwide Remote projects</p>
            </div>
            <Link 
              href="/contact"
              className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-500 transition-all active:scale-95 shadow-lg shadow-blue-900/20"
            >
              Hire Me
            </Link>
          </div>
        </div>

        <section className="space-y-8 text-zinc-400">
          <div className="h-[1px] w-full bg-gradient-to-r from-blue-500/30 to-transparent"></div>
          <h2 className="text-3xl font-black text-white tracking-tight uppercase">The Journey</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 leading-relaxed text-sm">
            <p>
              Starting with a passion for gaming montages and visual effects, I’ve evolved 
              into a full-scale digital storyteller. I specialize in high-energy edits, 
              commercial aesthetic videos, and cinematic motion graphics. 
            </p>
            <p>
              I bridge the gap between technical precision and creative rhythm. My workflow 
              is built on the latest industry standards to ensure every project is delivered 
              with the highest possible impact and visual clarity.
            </p>
          </div>
        </section>

        <footer className="mt-32 pt-8 border-t border-white/5">
          <Link href="/" className="text-zinc-500 hover:text-blue-400 transition-colors font-bold uppercase text-[10px] tracking-[0.4em] flex items-center gap-2">
            ← Back to creations
          </Link>
        </footer>
      </div>
    </div>
  );
}