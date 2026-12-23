"use client";

import { ClockIcon } from "@/components/Icons";
import { useAgenda } from "@/components/designs/useAgenda";
import { gatherings } from "@/content";
import { formatDay, formatMonth, nextOccurrence } from "@/lib/schedule";
import { useToday } from "@/lib/useToday";

const dayMs = 86_400_000;

export function NextService3() {
  const today = useToday();
  const next = useAgenda().find((i) => i.gathering.id === "eredienst");
  const days = today && next ? Math.round((next.date.getTime() - today.getTime()) / dayMs) : null;
  return (
    <p className="min-h-[3em]">
      <span className="block font-bold">{next ? `${formatDay(next.date)}, 10:00 uur` : "Elke zondag, 10:00 uur"}</span>
      <span className="block text-white/85">
        {days === null ? "Eerstvolgende dienst" : days === 0 ? "De dienst is vandaag" : days === 1 ? "De dienst is morgen" : `De dienst is over ${days} dagen`}
      </span>
    </p>
  );
}

export function Gatherings3() {
  const today = useToday();
  return (
    <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-rise="children">
      {gatherings.map((g) => {
        const next = today && nextOccurrence(g.rule, today);
        return (
          <li key={g.id} className="d3-card flex flex-col sm:min-h-72 p-6 pb-8">
            <h3 className="text-step-2 font-bold tracking-[-0.02em]">{g.title}</h3>
            {g.audience && <p className="soft">{g.audience}</p>}
            <p className="mt-4">{g.description}</p>
            <div className="mt-auto pt-6">
              <p className="hot font-bold">{g.id === "man-of-faith" ? "Zes keer per jaar op zaterdag" : g.when}</p>
              {g.time && <p className="soft">{g.time}</p>}
              <p className="soft min-h-[1.5em]">{next && `Eerstvolgende: ${next.getDate()} ${formatMonth(next)}`}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const tilts = [-1.4, 1.1, -0.7, 1.5, -1.1, 0.8];

export function Prikbord3() {
  const items = useAgenda().slice(0, 6);
  return (
    <ul className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {tilts.map((tilt, i) => {
        const item = items[i];
        return (
          <li key={i} data-swing={tilt} className="d3-note relative flex min-h-36 items-center gap-4 rounded-2xl bg-white p-4 pt-8 shadow-[0_16px_32px_-20px_rgb(60_20_0/0.5)] ring-1 ring-black/5">
            <span aria-hidden="true" className="absolute top-2 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff9a5c,#c4410e_70%)] shadow-[0_3px_4px_rgb(0_0_0/0.3)]" />
            {item && (
              <>
                <p className="grid size-20 shrink-0 content-center rounded-lg bg-[linear-gradient(160deg,#a83409,#c4410e)] text-center font-bold text-white">
                  <span className="text-step-3 leading-none tracking-[-0.03em]">{item.date.getDate()}</span>
                  <span>{formatMonth(item.date)}</span>
                </p>
                <div className="min-w-0">
                  <h3 className="text-step-1 font-bold">{item.gathering.title}</h3>
                  {item.tag && <p className="text-[#b53a0a]">{item.tag}</p>}
                  <p className="mt-1 flex items-start gap-2 text-[var(--muted)]">
                    <ClockIcon className="mt-1 size-4 shrink-0" />
                    {formatDay(item.date).split(" ")[0]}
                    {item.gathering.time && !item.gathering.time.startsWith("tijdens") && `, ${item.gathering.time.split(" tot ")[0]} uur`}
                  </p>
                </div>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}
