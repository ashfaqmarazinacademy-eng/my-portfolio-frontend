import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [ ['Home','home'], ['About','about'], ['Skills','skills'], ['Experience','experience'], ['Services','services'], ['Blog','blog'], ['Contact','contact'] ]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0b1020]/85 backdrop-blur-xl">
    <nav className="section-shell flex h-[76px] items-center justify-between">
      <a href="#home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500 font-black text-white shadow-lg shadow-violet-500/25">MA</span>
        <span className="text-lg font-bold tracking-tight text-white">Ashfaq<span className="text-violet-400">.</span></span>
      </a>
      <div className="hidden items-center gap-7 md:flex">
        {links.map(([label,id]) => <a key={id} href={`#${id}`} className="text-sm font-medium text-slate-300 transition hover:text-violet-300">{label}</a>)}
        <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-violet-400">Let's talk <ArrowUpRight size={16}/></a>
      </div>
      <button type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-lg border border-white/10 p-2 text-white md:hidden">{open ? <X/> : <Menu/>}</button>
    </nav>
    {open && <div className="border-t border-white/10 bg-[#0b1020] px-5 py-4 md:hidden"><div className="flex flex-col gap-1">{links.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-200 hover:bg-white/5">{label}</a>)}</div></div>}
  </header>
}
