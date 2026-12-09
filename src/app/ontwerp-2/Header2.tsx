"use client";

import { useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/Icons";
import { designNav } from "@/content";

export function Wordmark2({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-4">
      {/* A spring of water rising: "de bron" */}
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#f5571c,#ffc11f)] text-white">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <path d="M12 21V9m0 0c0-3 2-5 4-6M12 9c0-3-2-5-4-6M5 17c2 1.5 4.5 2 7 2s5-.5 7-2" />
        </svg>
      </span>
      <span className="leading-none" style={{ fontFamily: "var(--font-brico)" }}>
        <span className={`block text-step-1 font-bold tracking-tight ${light ? "text-white" : "text-[#18181b]"}`}>De Bron</span>
        <span className={`block text-step-n1 ${light ? "text-white/70" : "text-[#71717a]"}`}>van het Levende Woord</span>
      </span>
    </span>
  );
}

export function Header2() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-6 sm:px-8">
          <a href="#top" aria-label="De Bron van het Levende Woord, naar boven">
            <Wordmark2 />
          </a>
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Hoofdmenu">
            {designNav.map((item) => (
              <a key={item.href} href={item.href} className="whitespace-nowrap rounded-full px-4 py-2 text-step-0 text-[#3f3f46] transition hover:bg-[#fff1e8] hover:text-[#c4410e]">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#geven" className="hidden rounded-full bg-[#18181b] px-6 py-4 text-step-n1 font-bold text-white transition hover:bg-[#f5571c] sm:inline-flex">
              <span className="cap-trim">Doneren</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-2"
              aria-label={open ? "Menu sluiten" : "Menu openen"}
              className="grid size-11 place-items-center rounded-full hover:bg-black/5 xl:hidden"
            >
              {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div id="menu-2" className="fixed inset-0 z-40 overflow-y-auto bg-white px-6 pt-32 pb-10 xl:hidden">
          <nav className="flex flex-col pt-2" aria-label="Mobiel menu">
            {designNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-black/5 py-4 text-step-2 font-bold"
                style={{ fontFamily: "var(--font-brico)" }}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a href="#geven" onClick={() => setOpen(false)} className="mt-8 inline-flex rounded-full bg-[#f5571c] px-6 py-4 font-bold text-white">
              <span className="cap-trim">Doneren</span>
            </a>
        </div>
      )}
    </>
  );
}
