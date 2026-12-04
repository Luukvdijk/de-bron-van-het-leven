import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { DesignBar } from "@/components/designs/DesignBar";
import { ArrowIcon, ArrowUpRightIcon, ChildIcon, CupIcon, MailIcon, MusicIcon, PhoneIcon, PinIcon, PlayIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { about, big, gallery, gatherings, scripture, sermons, site, story, testimonials, designNav } from "@/content";
import { Agenda2, NextService2 } from "./Agenda2";
import { Header2, Wordmark2 } from "./Header2";

const brico: CSSProperties = { fontFamily: "var(--font-brico)" };
const glow = "bg-[linear-gradient(120deg,#f5571c,#ff8a1f_55%,#ffc11f)]";
// Deeper version behind white text, so it stays readable.
const glowDeep = "bg-[linear-gradient(120deg,#e0480f,#f5571c_45%,#ff8a1f)]";

function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-[clamp(2.2rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em] ${className}`} style={brico}>
      {children}
    </h2>
  );
}

function Pill({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2.5 rounded-full py-2 pr-2 pl-6 font-semibold transition ${
        dark ? "bg-[#18181b] text-white hover:bg-[#f5571c]" : "bg-[#f5571c] text-white hover:bg-[#18181b]"
      }`}
    >
      {children}
      <span className="grid size-9 place-items-center rounded-full bg-white/20 transition group-hover:translate-x-0.5">
        <ArrowIcon className="size-4" />
      </span>
    </a>
  );
}

const sunday = gatherings.filter((g) => g.group === "zondag");
const week = gatherings.filter((g) => g.group !== "zondag");

export default function Ontwerp2() {
  return (
    <div id="top" className="text-[1.0625rem] leading-relaxed">
      <DesignBar current={2} />
      <Header2 />

      {/* Hero: big type on white, photo collage on the right */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-40 -right-40 size-[38rem] rounded-full bg-[#ffe7d6] blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-14 pb-20 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pt-20 lg:pb-28">
          <div>
            <h1 className="rise text-[clamp(2.9rem,7vw,5.6rem)] font-extrabold leading-[0.95] tracking-[-0.04em]" style={brico}>
              Een thuis om{" "}
              <span className={`${glow} bg-clip-text text-transparent`}>God te ontmoeten</span> in Almere
            </h1>
            <p className="rise mt-7 max-w-lg text-lg text-[#52525b]" style={{ "--d": "120ms" } as CSSProperties}>
              Een gemeente vol aanbidding, dans en gebed, waar je met je hele gezin welkom bent. Kom een keer langs, de koffie staat klaar.
            </p>
            <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ "--d": "240ms" } as CSSProperties}>
              <Pill href="#bezoek">Kom een keer langs</Pill>
              <a href="#diensten" className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold hover:bg-black/5">
                <PlayIcon className="size-4 text-[#f5571c]" /> Kijk de dienst terug
              </a>
            </div>
          </div>

          <div className="rise relative mx-auto w-full max-w-lg" style={{ "--d": "200ms" } as CSSProperties}>
            <div className="relative ml-auto aspect-[4/5] w-[78%] overflow-hidden rounded-[2.5rem]">
              <Image src={big.flags.src} alt={big.flags.alt} fill preload sizes="(min-width:1024px) 420px, 78vw" className="object-cover" />
            </div>
            <div className="absolute bottom-10 left-0 aspect-square w-[46%] overflow-hidden rounded-full border-[6px] border-white shadow-xl">
              <Image src={big.dance.src} alt={big.dance.alt} fill sizes="240px" className="object-cover" />
            </div>
            <div className="absolute top-8 left-2 rounded-2xl bg-white px-5 py-4 shadow-[0_20px_50px_-20px_rgb(24_24_27/0.4)] sm:left-0">
              <NextService2 />
            </div>
          </div>
        </div>

        {/* Quick facts for a first visit */}
        <div id="bezoek" className="relative mx-auto max-w-7xl px-5 pb-20 sm:px-8">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: MusicIcon, title: "Zondag 10:00 uur", text: "Eredienst met lofprijs en prediking" },
              { icon: ChildIcon, title: "Kinderfeest", text: "Voor kinderen van 0 tot 11 jaar" },
              { icon: CupIcon, title: "Koffie na afloop", text: "Elkaar ontmoeten met een broodje" },
              { icon: PinIcon, title: site.street, text: `${site.postcode} ${site.city}`, href: site.mapsUrl },
            ].map(({ icon: Icon, title, text, href }) => (
              <a key={title} href={href ?? "#samenkomsten"} className="flex items-center gap-4 rounded-2xl bg-[#f4f4f5] p-4 transition hover:bg-[#fff1e8]">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-[#f5571c]">
                  <Icon className="size-6" />
                </span>
                <span>
                  <span className="block font-bold">{title}</span>
                  <span className="block text-sm text-[#71717a]">{text}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Who we are: dark statement */}
      <section id="over-ons" className="bg-[#18181b] py-24 text-white lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Reveal>
            <p className="text-[clamp(1.8rem,3.6vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em]" style={brico}>
              {about.statementStart} <span className="text-[#ff9a3d]">{about.statementAccent}</span> {about.statementEnd}
            </p>
          </Reveal>
          <Reveal delay={120}>
            {about.paragraphs.map((p) => (
              <p key={p} className="mb-4 text-white/70">
                {p}
              </p>
            ))}
            <div className="mt-8 flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
              <span className={`${glow} grid size-14 shrink-0 place-items-center rounded-full text-lg font-extrabold`} style={brico}>
                I&amp;J
              </span>
              <div>
                <p className="font-bold" style={brico}>
                  {site.leaders}
                </p>
                <p className="text-sm text-white/60">Voorgangers van De Bron</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Samenkomsten: bento */}
      <section id="samenkomsten" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <H2 className="max-w-xl">Samen geloven, de hele week door</H2>
          <p className="max-w-sm text-[#71717a]">
            &ldquo;{scripture.text}&rdquo; <span className="font-semibold text-[#18181b]">{scripture.ref}</span>
          </p>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Reveal className="md:col-span-2 lg:row-span-2">
            <article className={`${glowDeep} relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[2rem] p-8 text-white`}>
              <Image src={big.worship.src} alt="" fill sizes="(min-width:1024px) 620px, 100vw" className="object-cover opacity-25 mix-blend-multiply" />
              <div className="relative">
                <p className="text-sm font-semibold text-white/85">Elke zondag, 10:00 tot 13:00 uur</p>
                <h3 className="mt-1 text-4xl font-extrabold tracking-tight" style={brico}>
                  Eredienst
                </h3>
                <p className="mt-3 max-w-md text-white/90">
                  Samen God aanbidden met gebed, zang, dans, bijbellezing en prediking. De eerste zondag van de maand vieren we het Avondmaal.
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {sunday.slice(1).map((g) => (
                    <li key={g.id} className="rounded-full bg-white/20 px-3.5 py-1 text-sm font-medium">
                      {g.title}
                      {g.audience && ` (${g.audience})`}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
          {week.map((g, i) => (
            <Reveal key={g.id} delay={(i % 2) * 80} className={i === week.length - 1 && week.length % 2 === 1 ? "md:col-span-2 lg:col-span-4" : ""}>
              <article className="flex h-full flex-col rounded-[2rem] bg-[#f4f4f5] p-6 transition hover:-translate-y-1 hover:bg-[#fff1e8]">
                <p className="text-sm font-semibold text-[#c4410e]">{g.when}</p>
                <h3 className="mt-1 text-xl font-bold" style={brico}>
                  {g.title}
                </h3>
                <p className="mt-2 flex-1 text-[0.95rem] text-[#52525b]">{g.description}</p>
                {(g.time || g.audience) && <p className="mt-4 text-sm font-medium text-[#71717a]">{[g.time, g.audience].filter(Boolean).join(" · ")}</p>}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Diensten terugkijken */}
      <section id="diensten" className="bg-[#f4f4f5] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <H2 className="max-w-lg">Dienst gemist? Kijk hem terug</H2>
            <p className="max-w-sm text-[#71717a]">Elke week staat de nieuwste dienst hier online, zodat je thuis of onderweg kunt meekijken.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
            <Reveal>
              <a href="#diensten" className="group relative block aspect-video overflow-hidden rounded-[2rem]">
                <Image src={big.preaching.src} alt={big.preaching.alt} fill sizes="(min-width:1024px) 760px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <span className="absolute top-6 left-6 rounded-full bg-[#f5571c] px-3.5 py-1 text-sm font-semibold text-white">Nieuwste dienst</span>
                <span className="absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-[#f5571c] transition group-hover:scale-110">
                  <PlayIcon className="ml-1 size-8" />
                </span>
                <span className="absolute inset-x-6 bottom-6 text-white">
                  <span className="block text-sm text-white/75">
                    {sermons[0].date} · {sermons[0].speaker}
                  </span>
                  <span className="block text-2xl font-bold sm:text-3xl" style={brico}>
                    {sermons[0].title}
                  </span>
                </span>
              </a>
            </Reveal>
            <div className="grid gap-5">
              {sermons.slice(1).map((s, i) => (
                <Reveal key={s.title} delay={(i + 1) * 100}>
                  <a href="#diensten" className="group flex h-full items-center gap-4 rounded-[1.5rem] bg-white p-3 transition hover:shadow-lg">
                    <span className="relative aspect-[4/3] w-32 shrink-0 overflow-hidden rounded-2xl sm:w-40">
                      <Image src={s.image.src} alt="" fill sizes="160px" className="object-cover" />
                      <span className="absolute inset-0 grid place-items-center bg-black/25 text-white">
                        <PlayIcon className="size-6" />
                      </span>
                    </span>
                    <span>
                      <span className="block text-sm text-[#71717a]">{s.date}</span>
                      <span className="block text-lg font-bold leading-snug" style={brico}>
                        {s.title}
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Agenda */}
      <section id="agenda" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:py-32">
        <Reveal>
          <H2>Agenda</H2>
          <p className="mt-5 max-w-sm text-[#71717a]">Wat er de komende weken gebeurt. Altijd actueel, zodat je weet waar en wanneer je welkom bent.</p>
          <div className="mt-8">
            <Pill href={`mailto:${site.email}`} dark>
              Vraag iets over een activiteit
            </Pill>
          </div>
        </Reveal>
        <Agenda2 />
      </section>

      {/* Photos: masonry */}
      <section id="fotos" className="px-5 pb-24 sm:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <H2>Een blik in onze gemeente</H2>
          </Reveal>
          <div className="mt-12 columns-2 gap-4 md:columns-3 [&>*]:mb-4">
            {gallery.map((p, i) => (
              <Reveal key={p.src} delay={(i % 3) * 70}>
                <div className={`relative overflow-hidden rounded-[1.5rem] ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width:768px) 400px, 50vw" className="object-cover transition duration-700 hover:scale-105" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Story: timeline */}
      <section className="bg-[#18181b] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <H2 className="max-w-2xl">Hoe het begon</H2>
            <p className="mt-4 max-w-xl text-white/60">{story.intro}</p>
          </Reveal>
          <div className="relative mt-14 grid gap-10 border-l border-white/15 pl-8 lg:grid-cols-5 lg:gap-6 lg:border-t lg:border-l-0 lg:pt-10 lg:pl-0">
            {story.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <div className="relative">
                  <span className={`absolute top-1.5 -left-[2.4rem] size-3 rounded-full lg:-top-[2.85rem] lg:left-0 ${i === 3 ? glow : "bg-white/40"}`} />
                  <p className={`text-sm font-semibold ${i === 3 ? "text-[#ff9a3d]" : "text-white/50"}`}>{s.when}</p>
                  <h3 className="mt-1 text-lg font-bold" style={brico}>
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] text-white/65">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <H2>Wat anderen vertellen</H2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 100}>
              <figure className={`flex h-full flex-col rounded-[2rem] p-8 ${i === 0 ? `${glowDeep} text-white` : "bg-[#fff1e8]"}`}>
                <span className={`text-6xl leading-none font-extrabold ${i === 0 ? "text-white/40" : "text-[#f5571c]/40"}`} style={brico} aria-hidden>
                  &ldquo;
                </span>
                <blockquote className={`mt-2 flex-1 text-lg ${i === 0 ? "text-white" : "text-[#3f3f46]"}`}>{t.quote}</blockquote>
                <figcaption className="mt-6 font-bold" style={brico}>
                  {t.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Visit + contact */}
      <section id="contact" className="px-5 pb-6 sm:px-8">
        <div className={`${glowDeep} relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] px-6 py-16 text-white sm:px-14 lg:py-20`}>
          <div className="absolute -right-20 -bottom-32 size-96 rounded-full bg-white/15 blur-2xl" />
          <div className="relative grid gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <H2>Kom zondag een keer langs</H2>
              <p className="mt-5 max-w-md text-white/90">Je bent welkom zoals je bent. Om 10:00 uur beginnen we, na de dienst drinken we samen koffie.</p>
              <div className="mt-8">
                <Pill href={site.mapsUrl} dark>
                  Plan je route
                </Pill>
              </div>
            </div>
            <ul className="space-y-3 self-end">
              {[
                { icon: PinIcon, label: `${site.street}, ${site.postcode} ${site.city}`, href: site.mapsUrl },
                { icon: PhoneIcon, label: site.phone, href: site.phoneHref },
                { icon: MailIcon, label: site.email, href: `mailto:${site.email}` },
              ].map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a href={href} className="flex items-center gap-4 rounded-2xl bg-white/15 px-5 py-4 font-medium transition hover:bg-white/25">
                    <Icon className="size-5 shrink-0" />
                    <span className="break-all">{label}</span>
                    <ArrowUpRightIcon className="ml-auto size-4 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 border-b border-black/10 pb-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Wordmark2 />
            <p className="mt-4 max-w-xs text-[#71717a]">Apostolisch-profetische gemeente in Almere, sinds februari 2009.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-2 text-[#52525b]">
              {designNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-[#f5571c]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div id="geven">
            <p className="font-bold" style={brico}>
              Geven (ANBI)
            </p>
            <p className="mt-2 text-sm text-[#71717a]">
              {site.legalName}
              <br />
              KvK {site.kvk} · RSIN {site.rsin}
            </p>
            <a href="#geven" className="mt-4 inline-flex rounded-full bg-[#18181b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#f5571c]">
              Doneren
            </a>
          </div>
        </div>
        <p className="pt-6 text-sm text-[#a1a1aa]">
          © {new Date().getFullYear()} {site.name}
        </p>
      </footer>
    </div>
  );
}
