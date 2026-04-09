"use client";

import { useState } from "react";
import { Coffee, Sparkles, Aperture } from "lucide-react";
import { DonateModal } from "./DonateModal";

export function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8 max-w-7xl">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg shadow-pink-500/20 text-white">
              <Aperture size={24} className="fill-current text-pink-100" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              AuraCr<span className="text-pink-400">aft</span>
            </span>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="group flex items-center gap-2 rounded-full bg-[#FFDD00]/10 border border-[#FFDD00]/20 px-4 py-2 text-sm font-semibold text-[#FFDD00] transition-all hover:bg-[#FFDD00] hover:text-black hover:shadow-lg hover:shadow-[#FFDD00]/20"
          >
            <Coffee size={18} className="transition-transform group-hover:scale-110" />
            <span className="hidden sm:inline">Buy me a coffee</span>
            <span className="sm:hidden">Support</span>
          </button>
        </div>
      </header>

      <DonateModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
