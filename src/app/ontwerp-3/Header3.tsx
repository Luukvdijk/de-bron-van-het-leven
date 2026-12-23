"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/Icons";
import { designNav, photos } from "@/content";

export function Header3() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("section[id], footer[id]").forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  // Open menu: Escape closes it and Tab stays inside the header.
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (e.key !== "Tab") return;
      const items = [...header.current!.querySelectorAll<HTMLElement>("a, button")].filter((el) => el.offsetParent !== null);
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className={`on-dark sticky top-0 z-50 text-white transition-colors duration-300 ${scrolled || open ? "bg-[#202020]" : "bg-transparent"}`}
    >
      <div className="relative z-10 mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 sm:px-8">
        <a href="#top" className="shrink-0" aria-label="De Bron van het Levende Woord, naar boven">
          <Image src={photos.logo.src} alt="" width={photos.logo.width} height={photos.logo.height} sizes="96px" className="h-12 w-auto" preload />
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Hoofdmenu">
          {designNav.map((item) => (
            <a key={item.href} href={item.href} aria-current={active === item.href ? "location" : undefined} className="d3-link pt-1.5">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href="#geven" className="d3-btn !hidden sm:!inline-flex" style={{ "--roll": "#fff", "--roll-ink": "#202020" } as React.CSSProperties}>
            <span className="cap-trim">Doneren</span>
          </a>
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-3"
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            className="grid size-12 place-items-center rounded-full active:scale-[0.97] lg:hidden"
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </div>
      <div
        id="menu-3"
        inert={!open}
        data-lenis-prevent
        className="fixed inset-0 overflow-y-auto bg-[linear-gradient(160deg,#a83409,#c4410e)] px-6 pt-36 pb-10 transition-[clip-path,visibility] duration-700 ease-[var(--unfurl)] lg:hidden"
        style={{ clipPath: open ? "ellipse(150% 130% at 50% 0%)" : "ellipse(110% 0% at 50% 0%)", visibility: open ? "visible" : "hidden" }}
      >
        <nav className="flex flex-col" aria-label="Mobiel menu">
          {designNav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="py-2 text-step-4 font-bold tracking-[-0.03em]">
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#geven" onClick={() => setOpen(false)} className="d3-btn d3-btn--white mt-8">
          <span className="cap-trim">Doneren</span>
        </a>
      </div>
    </header>
  );
}
