"use client";

import { ClockIcon } from "@/components/Icons";
import { formatDay, formatMonth } from "@/lib/schedule";
import { useAgenda } from "@/components/designs/useAgenda";

export function NextService1() {
  const items = useAgenda();
  const next = items.find((i) => i.gathering.id === "eredienst");
  return (
    <p className="min-h-[1.5em] text-step-0 text-[#202020]">
      {next ? (
        <>
          <span className="font-bold">Volgende dienst:</span> {formatDay(next.date)}, 10:00 uur
          {next.tag && <span className="text-[#c4410e]"> ({next.tag.toLowerCase()})</span>}
        </>
      ) : (
        <span className="font-bold">Elke zondag om 10:00 uur</span>
      )}
    </p>
  );
}

export function Agenda1() {
  const items = useAgenda().slice(0, 6);
  return (
    <div className="mt-12 grid min-h-[200px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ gathering, date, tag }) => (
        <article
          key={gathering.id}
          className="flex gap-4 rounded-3xl bg-white p-4 shadow-[0_10px_30px_-18px_rgb(32_32_32/0.35)] ring-1 ring-black/5 transition hover:-translate-y-1"
        >
          <div className="grid w-16 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#f26837] to-[#ffb01f] py-2 text-white">
            <span className="text-step-2 font-bold leading-none">{date.getDate()}</span>
            <span className="text-step-n1 font-bold uppercase tracking-wider">{formatMonth(date)}</span>
          </div>
          <div className="min-w-0">
            <h3 className="text-step-1 font-bold">{gathering.title}</h3>
            {tag && <p className="text-step-n1 text-[#c4410e]">{tag}</p>}
            <p className="mt-1 flex items-center gap-2 text-step-n1 text-[#5b5b60]">
              <ClockIcon className="size-4 shrink-0" />
              {formatDay(date)}
              {gathering.time && !gathering.time.startsWith("tijdens") && `, ${gathering.time.split(" tot ")[0]}`}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
