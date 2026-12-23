"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowIcon, CloseIcon, PlayIcon } from "@/components/Icons";
import { big, gallery, sermons, testimonials } from "@/content";

const stills = [big.preaching, big.worship, big.redFlag];

export function Sermons3() {
  const [on, setOn] = useState(0);
  return (
    <div className="grid items-end gap-8 lg:grid-cols-12">
      <figure className="lg:col-span-8">
        <div className="relative aspect-video overflow-hidden rounded-3xl bg-[#6d2208]" data-unfurl="0">
          <Image src={stills[on].src} alt={stills[on].alt} fill sizes="(min-width:1024px) 800px, 100vw" className="d3-swap object-cover" key={on} />
          <span className="absolute inset-0 bg-[linear-gradient(0deg,rgb(20_10_5/0.8),transparent_55%)]" />
          <span aria-hidden="true" className="absolute top-4 right-4 grid size-12 place-items-center sm:top-1/2 sm:right-1/2 sm:size-20 sm:translate-x-1/2 sm:-translate-y-1/2 rounded-full bg-white text-[#c4410e]">
            <PlayIcon className="ml-0.5 size-5 sm:ml-1 sm:size-8" />
          </span>
          <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-6" aria-live="polite">
            <span className="block text-step-1 font-bold tracking-[-0.02em] sm:text-step-2">{sermons[on].title}</span>
            <span>
              {sermons[on].speaker}, {sermons[on].date.toLowerCase()}
            </span>
          </figcaption>
        </div>
      </figure>
      <ul className="grid gap-2 lg:col-span-4">
        {sermons.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              aria-pressed={on === i}
              onClick={() => setOn(i)}
              className="d3-sermon flex w-full items-center gap-4 rounded-2xl p-4 text-left active:scale-[0.98]"
            >
              <PlayIcon className="size-5 shrink-0" />
              <span>
                <span className="block font-bold">{s.title}</span>
                <span>{s.date}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const spans = [
  "col-span-2 aspect-[3/2] md:col-span-7",
  "aspect-square md:col-span-5 md:aspect-auto",
  "aspect-square md:col-span-4 md:aspect-[4/3]",
  "col-span-2 aspect-[3/2] md:col-span-4 md:aspect-[4/3]",
  "aspect-square md:col-span-4 md:aspect-[4/3]",
  "aspect-square md:col-span-5 md:aspect-auto",
  "col-span-2 aspect-[3/2] md:col-span-7",
];

export function Gallery3() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [on, setOn] = useState(0);
  const step = (by: number) => setOn((v) => (v + by + gallery.length) % gallery.length);
  const photo = gallery[on];
  return (
    <>
      <ul className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-12">
        {gallery.map((p, i) => (
          <li key={p.src} className={spans[i]}>
            <button
              type="button"
              data-unfurl={(i % 3) * 0.08}
              onClick={() => {
                setOn(i);
                dialog.current?.showModal();
              }}
              aria-label={`Foto vergroten: ${p.alt}`}
              className="d3-photo relative block size-full cursor-zoom-in overflow-hidden rounded-2xl"
            >
              <Image src={p.src} alt="" fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Foto's"
        data-lenis-prevent
        className="d3-dialog on-dark w-[min(92vw,1024px,110svh)] p-2"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
          <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="1024px" className="d3-swap object-cover" />
        </div>
        <div className="mt-4 flex items-center gap-2">
          <p className="mr-auto" aria-live="polite">
            {photo.alt}
          </p>
          <RoundButton label="Vorige foto" onClick={() => step(-1)}>
            <ArrowIcon className="size-5 rotate-180" />
          </RoundButton>
          <RoundButton label="Volgende foto" onClick={() => step(1)}>
            <ArrowIcon className="size-5" />
          </RoundButton>
          <RoundButton label="Sluiten" onClick={() => dialog.current?.close()}>
            <CloseIcon className="size-5" />
          </RoundButton>
        </div>
      </dialog>
    </>
  );
}

function RoundButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="d3-btn d3-btn--line size-12 shrink-0 !p-0">
      {children}
    </button>
  );
}

export function Testimonials3() {
  const [on, setOn] = useState(0);
  const last = testimonials.length - 1;
  return (
    <div>
      <div className="grid">
        {testimonials.map((t, i) => (
          <figure key={t.name} className="d3-quote" data-on={i === on} aria-hidden={i !== on} style={{ "--side": Math.sign(i - on) } as React.CSSProperties}>
            <blockquote className="max-w-4xl text-step-1 text-balance md:text-step-3">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-8 font-bold">{t.name}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-12 flex items-center gap-2">
        <RoundButton label="Vorige getuigenis" onClick={() => setOn(on === 0 ? last : on - 1)}>
          <ArrowIcon className="size-5 rotate-180" />
        </RoundButton>
        <RoundButton label="Volgende getuigenis" onClick={() => setOn(on === last ? 0 : on + 1)}>
          <ArrowIcon className="size-5" />
        </RoundButton>
        <p className="ml-4 tabular-nums" aria-live="polite">
          {on + 1} van {testimonials.length}
        </p>
      </div>
    </div>
  );
}
