'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-[100] border-b border-white/5 bg-black/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-xl sm:text-2xl font-black tracking-tighter hover:text-blue-400 transition-all uppercase">
          R<span className="text-blue-500">.</span>EDITS
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400">
          <Link href="/about" className="hover:text-white transition-colors">About</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          <Link href="/hire" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-500 transition-all active:scale-95">
            Hire Me
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white flex flex-col gap-1.5 p-2" onClick={() => setIsOpen(!isOpen)}>
          <div className={`h-0.5 w-6 bg-white transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
          <div className={`h-0.5 w-6 bg-white transition-all ${isOpen ? 'opacity-0' : ''}`}></div>
          <div className={`h-0.5 w-6 bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
        </button>
      </div>


      <div className={`md:hidden absolute w-full bg-[#050505] border-b border-white/10 transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col items-center gap-8 py-10 font-bold uppercase tracking-[0.3em] text-sm">
          <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          <Link href="/hire" className="text-blue-500" onClick={() => setIsOpen(false)}>Hire Me</Link>
        </div>
      </div>
    </nav>
  )
}