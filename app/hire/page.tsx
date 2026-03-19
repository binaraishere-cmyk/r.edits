'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function HirePage() {
  const [copied, setCopied] = useState(false)
  const discordId = "rashmika0430"

  const copyDiscord = () => {
    navigator.clipboard.writeText(discordId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6 selection:bg-blue-500/30">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex justify-between items-end border-b border-white/5 pb-12 mb-12">
          <div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-2">
              HIRE<span className="text-blue-500">.</span>ME
            </h1>
            <p className="text-zinc-500 text-[10px] font-bold tracking-[0.4em] uppercase">
              Available for high-end video editing
            </p>
          </div>

          <Link 
            href="/" 
            className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-500 hover:text-blue-400 transition-all pb-2 group flex items-center gap-2"
          >
            <span className="text-blue-500 group-hover:-translate-x-1 transition-transform">←</span> 
            Home
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          
          <div className="bg-blue-600/5 border border-blue-500/10 p-10 backdrop-blur-xl rounded-[2.5rem] hover:bg-blue-600/10 transition-all group relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full group-hover:bg-blue-500/20 transition-all"></div>
            
            <h2 className="text-zinc-500 text-[10px] font-bold tracking-widest uppercase mb-8">Primary Contact</h2>
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white font-black shadow-[0_0_30px_rgba(37,99,235,0.3)]">
                  D
                </div>
                <div>
                  <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Discord ID</p>
                  <p className="text-3xl font-black tracking-tight group-hover:text-blue-400 transition-colors uppercase italic">{discordId}</p>
                </div>
              </div>
              
              <button 
                onClick={copyDiscord}
                className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black tracking-widest uppercase text-xs hover:bg-blue-500 transition-all active:scale-95 shadow-lg shadow-blue-900/20"
              >
                {copied ? 'ID Copied to Clipboard' : 'Copy Discord ID'}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between py-6">
            <div className="space-y-10">
              <p className="text-zinc-400 leading-relaxed max-w-sm text-sm font-medium">
                Specializing in high-retention edits and cinematic motion design. 
                Whether it's gaming content or high-end shorts, every frame at <span className="text-blue-400 italic font-bold">r.edits</span> is optimized for speed and maximum quality.
              </p>
              
              <div className="flex gap-16">
                <div>
                  <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest mb-2">Current Status</p>
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    <p className="font-black text-blue-500 uppercase tracking-tighter text-lg italic">Ready to Edit</p>
                  </div>
                </div>
                <div>
                  <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest mb-2">Response Time</p>
                  <p className="font-black uppercase tracking-tighter text-lg italic">Under 24H</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
                <p className="text-[10px] font-bold text-zinc-700 uppercase tracking-[0.5em] mb-4">r.edits studio workflow</p>
                <div className="h-[1px] w-full bg-gradient-to-r from-blue-500/40 via-blue-500/10 to-transparent"></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}