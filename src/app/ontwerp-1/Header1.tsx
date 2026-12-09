"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/Icons";
import { designNav, photos } from "@/content";

export function Header1() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-colors duration-300 ${
          scrolled || open ? "bg-[#202020] shadow-[0_8px_30px_-12px_rgb(0_0_0/0.5)]" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 sm:px-8">
          <a href="#top" className="shrink-0" aria-label="De Bron van het Levende Woord, naar boven">
            <Image src={photos.logo.src} alt={photos.logo.alt} width={photos.logo.width} height={photos.logo.height} className="h-12 w-auto" preload />
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Hoofdmenu">
            {designNav.map((item) => (
              <a key={item.href} href={item.href} className="text-step-0 text-white/85 transition-colors hover:text-[#ffc11f]">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <a
              href="#geven"
              className="hidden rounded-full bg-[#f5571c] px-6 py-4 text-step-n1 font-bold uppercase tracking-wide text-white transition hover:bg-[#d9470f] sm:inline-flex"
            >
              <span className="cap-trim">Doneren</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-1"
              aria-label={open ? "Menu sluiten" : "Menu openen"}
              className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10 lg:hidden"
            >
              {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div id="menu-1" className="fixed inset-0 z-40 overflow-y-auto bg-[#202020] px-6 pt-32 pb-10 lg:hidden">
          <nav className="flex flex-col border-t border-white/10 pt-4" aria-label="Mobiel menu">
            {designNav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 text-step-1 text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <a href="#geven" onClick={() => setOpen(false)} className="mt-8 inline-flex rounded-full bg-[#f5571c] px-6 py-4 font-bold uppercase tracking-wide text-white">
              <span className="cap-trim">Doneren</span>
            </a>
        </div>
      )}
    </>
  );
}
