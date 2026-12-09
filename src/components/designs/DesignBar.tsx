import Link from "next/link";

const designs = [
  { href: "/ontwerp-1", label: "Ontwerp 1", note: "dicht bij de huidige website" },
  { href: "/ontwerp-2", label: "Ontwerp 2", note: "een stap verder" },
];

// Thin bar above both proposals so the client can switch between them.
export function DesignBar({ current }: { current: 1 | 2 }) {
  return (
    <div className="relative z-[60] bg-[#111] px-4 py-2 text-step-n1 text-white/70">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1">
        <span className="hidden sm:inline">Ontwerpvoorstel voor De Bron van het Levende Woord</span>
        <nav className="flex gap-2" aria-label="Ontwerpen">
          {designs.map((d, i) => {
            const active = current === i + 1;
            return (
              <Link
                key={d.href}
                href={d.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-1 transition-colors ${
                  active ? "bg-white font-bold text-[#111]" : "text-white/80 hover:bg-white/10"
                }`}
              >
                {d.label}
                <span className="hidden md:inline">: {d.note}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
