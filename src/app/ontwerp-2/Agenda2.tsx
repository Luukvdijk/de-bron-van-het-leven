"use client";

import { ArrowIcon } from "@/components/Icons";
import { useAgenda } from "@/components/designs/useAgenda";
import { formatDay, formatMonth, formatWeekday } from "@/lib/schedule";

const brico = { fontFamily: "var(--font-brico)" };

export function NextService2() {
  const next = useAgenda().find((i) => i.gathering.id === "eredienst");
  return (
    <div className="min-h-[3.25rem]">
      <p className="text-sm text-[#71717a]">Volgende dienst</p>
      <p className="text-lg font-bold leading-tight" style={brico}>
        {next ? `${formatDay(next.date)}, 10:00` : "Elke zondag, 10:00"}
      </p>
      {next?.tag && <p className="text-sm font-medium text-[#c4410e]">{next.tag}</p>}
    </div>
  );
}

export function Agenda2() {
  const items = useAgenda().slice(0, 6);
  return (
    <ul className="min-h-[300px] divide-y divide-black/10 border-y border-black/10">
      {items.map(({ gathering, date, tag }) => (
        <li key={gathering.id} className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 py-5 sm:grid-cols-[6rem_1fr_auto] sm:gap-8">
          <div className="leading-none" style={brico}>
            <span className="block text-4xl font-extrabold tracking-tight sm:text-5xl">{date.getDate()}</span>
            <span className="mt-1 block text-sm font-semibold uppercase text-[#f5571c]">{formatMonth(date)}</span>
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-bold sm:text-xl" style={brico}>
              {gathering.title}
            </h3>
            <p className="text-[0.95rem] text-[#71717a]">
              {formatWeekday(date)}
              {gathering.time && `, ${gathering.time}`}
              {tag && <span className="font-medium text-[#c4410e]"> · {tag}</span>}
            </p>
          </div>
          <span className="grid size-10 place-items-center rounded-full bg-[#f4f4f5] transition group-hover:bg-[#f5571c] group-hover:text-white">
            <ArrowIcon className="size-4" />
          </span>
        </li>
      ))}
    </ul>
  );
}
