"use client";
import { useState } from "react";
import { UsernameGenerator } from "@/components/UsernameGenerator";
import { PasswordGenerator } from "@/components/PasswordGenerator";
import { AvatarGenerator } from "@/components/AvatarGenerator";
import { CoverGenerator } from "@/components/CoverGenerator";
import { ChevronDown } from "lucide-react";

export default function Home() {
  const [openSection, setOpenSection] = useState("cover");

  const sections = [
    { id: "username", title: "Username Generator", component: <UsernameGenerator /> },
    { id: "password", title: "Password Generator", component: <PasswordGenerator /> },
    { id: "avatar", title: "Avatar Engine", component: <AvatarGenerator /> },
    { id: "cover", title: "Cover Creator", component: <CoverGenerator /> }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-8 py-10">
      <h1 className="text-5xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500 text-center mb-16">AuraCraft</h1>
      <div className="flex flex-col gap-6">
        {sections.map(section => (
          <div key={section.id} className={`border border-pink-500/30 rounded-2xl overflow-hidden transition-all duration-500 ${openSection === section.id ? 'shadow-2xl shadow-pink-500/20' : ''}`}>
            <button 
              onClick={() => setOpenSection(openSection === section.id ? "" : section.id)}
              className={`w-full flex items-center justify-between p-6 md:p-8 text-left transition-colors ${openSection === section.id ? 'bg-pink-500/10' : 'bg-slate-900/50 hover:bg-slate-900'}`}
            >
              <h2 className="text-2xl font-bold text-white">{section.title}</h2>
              <ChevronDown className={`text-pink-400 transition-transform duration-500 ${openSection === section.id ? 'rotate-180' : ''}`} size={32} />
            </button>
            <div className={`grid transition-all duration-500 ease-in-out ${openSection === section.id ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden">
                <div className="p-6 md:p-10 bg-black/20 border-t border-pink-500/20">
                  {section.component}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}