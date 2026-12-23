"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { createCloth } from "./cloth";

gsap.registerPlugin(ScrollTrigger);

// All motion of this design: smooth scroll, the cloth, and everything that moves in its wind.
export function Motion3() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const root = canvas.closest<HTMLElement>("[data-page]")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cloth = createCloth(canvas, root);
    const cleanup: (() => void)[] = [];

    const state = { time: 0, wind: 0, head: 0 };
    const target = () => cloth!.lengthAt(window.scrollY + window.innerHeight * 1.02);

    if (cloth) {
      cloth.measure();
      root.dataset.gl = "on";
      const observer = new ResizeObserver(() => {
        cloth.measure();
        if (still) state.head = 1e9;
        cloth.render(state);
      });
      observer.observe(root);
      observer.observe(canvas);
      cleanup.push(() => {
        observer.disconnect();
        delete root.dataset.gl;
        cloth.destroy();
      });
    }

    if (still) {
      if (cloth) {
        state.time = 2;
        state.head = 1e9;
        const draw = () => cloth.render(state);
        draw();
        window.addEventListener("scroll", draw, { passive: true });
        cleanup.push(() => window.removeEventListener("scroll", draw));
      }
      return () => cleanup.forEach((fn) => fn());
    }

    const lenis = new Lenis({ anchors: true, lerp: 0.12 });
    lenis.on("scroll", ScrollTrigger.update);

    const ctx = gsap.context(() => {
      const notes = gsap.utils.toArray<HTMLElement>("[data-swing]").map((el) => ({
        turn: gsap.quickSetter(el, "rotation", "deg"),
        base: Number(el.dataset.swing),
      }));
      let last = window.scrollY;
      const intro = { open: 0 };
      gsap.to(intro, { open: 1, duration: 2, delay: 0.35, ease: "power2.inOut" });

      const tick = (time: number, delta: number) => {
        lenis.raf(time * 1000);
        const dt = Math.min(delta, 50) / 1000;
        const y = window.scrollY;
        const speed = Math.min(Math.abs(y - last) / Math.max(dt, 0.001) / 2600, 1);
        const direction = Math.sign(y - last);
        last = y;
        state.wind += (speed - state.wind) * (1 - Math.exp(-dt * 3.5));
        state.time += dt * (0.75 + state.wind * 1.8);
        for (const note of notes) note.turn(note.base + Math.sin(state.time * 1.6 + note.base * 2) * (0.35 + state.wind * 4) + direction * state.wind);
        if (!cloth) return;
        // The cloth trails the visitor a little, but never leaves the reading area empty.
        const goal = target() * intro.open;
        const floor = cloth.lengthAt(y + window.innerHeight * 0.8) * intro.open;
        state.head = Math.max(floor, state.head + (goal - state.head) * (1 - Math.exp(-dt * 5)));
        cloth.render(state);
      };
      gsap.ticker.add(tick);
      cleanup.push(() => gsap.ticker.remove(tick));

      const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.9;

      gsap.utils.toArray<HTMLElement>("[data-rise]").filter(below).forEach((el) => {
        const items = el.dataset.rise === "children" ? el.children : el;
        gsap.from(items, {
          y: 32, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.07, clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Photos roll open from the top, like cloth.
      gsap.utils.toArray<HTMLElement>("[data-unfurl]").filter(below).forEach((el) => {
        const image = el.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 86%", once: true }, delay: Number(el.dataset.unfurl) || 0 });
        tl.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.out", clearProps: "clipPath" });
        if (image) tl.from(image, { scale: 1.12, duration: 1.5, ease: "expo.out", clearProps: "transform" }, 0);
      });

      // The statement gets its colour while you read it.
      const words = gsap.utils.toArray<HTMLElement>("[data-word]");
      if (words.length)
        gsap.from(words, {
          color: "#8c8c92", stagger: 0.1, duration: 0.4, ease: "none",
          scrollTrigger: { trigger: words[0].parentElement, start: "top 82%", end: "bottom 52%", scrub: 0.4 },
        });
    }, root);

    return () => {
      cleanup.forEach((fn) => fn());
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] h-lvh w-full" />;
}
