'use client'

import Link from 'next/link'
import Navbar from './components/Navbar'
import ParticlesBackground from './components/ParticlesBackground'

export default function Home() {
  return (
    <main className="relative min-h-screen text-white overflow-x-hidden selection:bg-blue-500 selection:text-black">
      <ParticlesBackground />
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20">
        <div className="mb-6 sm:mb-10 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-[9px] sm:text-[10px] font-bold tracking-[0.3em] uppercase animate-pulse">
          Available for Bookings 2026
        </div>
        
        <h1 className="relative group text-[22vw] md:text-[13rem] font-[1000] tracking-tighter leading-[0.7] text-center select-none">
          R<span className="text-blue-500">.</span>EDITS
          <div className="absolute -inset-2 bg-blue-500/10 blur-[80px] md:blur-[120px] rounded-full -z-10"></div>
        </h1>

        <div className="mt-12 md:mt-16 flex flex-col items-center gap-6">
          <p className="text-zinc-500 text-[9px] md:text-xs tracking-[0.5em] md:tracking-[0.8em] uppercase font-bold text-center leading-loose">
            Specialized Video Editor <br /> & Motion Designer
          </p>
          <div className="h-16 md:h-20 w-[1px] bg-gradient-to-b from-blue-500 to-transparent"></div>
        </div>
      </section>

      {/* Stats Section - Grid scales from 1 column to 3 */}
      <section className="relative pb-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          
          <div className="group p-6 md:p-8 bg-zinc-900/30 border border-white/5 backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] hover:border-blue-500/40 transition-all">
            <p className="text-blue-500 font-mono text-[9px] tracking-[0.4em] uppercase mb-4">Professionalism</p>
            <h3 className="text-3xl md:text-4xl font-black italic tracking-tighter mb-2 group-hover:text-blue-400">4+ YEARS</h3>
            <p className="text-zinc-500 text-xs md:text-sm leading-relaxed">
              Extensive experience in high-end motion design and cinematic storytelling.
            </p>
          </div>

          <div className="group p-6 md:p-8 bg-blue-600/5 border border-blue-500/20 backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] hover:bg-blue-600/10 transition-all relative overflow-hidden">
            <p className="text-blue-400 font-mono text-[9px] tracking-[0.4em] uppercase mb-4">Standard</p>
            <h3 className="text-3xl md:text-4xl font-black italic tracking-tighter mb-2 uppercase">Top Quality</h3>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              Industry-grade color grading and seamless 4K delivery for every project.
            </p>
          </div>

          <div className="group p-6 md:p-8 bg-zinc-900/30 border border-white/5 backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] hover:border-blue-500/40 transition-all">
            <p className="text-blue-500 font-mono text-[9px] tracking-[0.4em] uppercase mb-4">Workflow</p>
            <h3 className="text-3xl md:text-4xl font-black italic tracking-tighter mb-2 group-hover:text-blue-400">FAST TURN</h3>
            <p className="text-zinc-500 text-xs md:text-sm leading-relaxed">
              Optimized editing workflow providing high-retention content with rapid delivery.
            </p>
          </div>

        </div>
      </section>

      <footer className="py-20 border-t border-white/5 text-center px-6">
        <div className="text-blue-500 font-black text-3xl md:text-4xl mb-8 tracking-tighter italic">r.edits</div>
        <p className="text-zinc-600 text-[9px] tracking-[0.4em] md:tracking-[0.6em] uppercase leading-loose">
          r.edits Studio • 2026<br />
          Built by Rashmika<br />
          <Link href="/rights" className="text-blue-500/40 hover:text-blue-500 transition-colors mt-4 block">
            Usage Rights Reserved
          </Link>
        </p>
      </footer>
    </main>
  );
}