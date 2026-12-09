import Image from "next/image";
import type { ReactNode } from "react";
import { DesignBar } from "@/components/designs/DesignBar";
import { ArrowIcon, CrossIcon, DoveIcon, MailIcon, PhoneIcon, PinIcon, PlayIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { about, big, gallery, gatherings, photos, scripture, sermons, site, story, testimonials, designNav } from "@/content";
import { Agenda1, NextService1 } from "./Agenda1";
import { Header1 } from "./Header1";

// Their own brand gradient, ending a little deeper so white text stays readable.
const gradient = "bg-[linear-gradient(114deg,#f26837_45%,#ffa51f_100%)]";

function Badge({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`mx-auto mb-6 grid size-14 place-items-center rounded-full ${
        light ? "bg-white/15 text-[#ffc11f]" : "bg-[#fff1d6] text-[#f5911c]"
      }`}
    >
      {children}
    </span>
  );
}

function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-[clamp(1.9375rem,1.4rem+1.6vw,2.4375rem)] leading-[1.2] font-bold tracking-tight ${className}`}>{children}</h2>;
}

function Button({ href, children, variant = "solid" }: { href: string; children: ReactNode; variant?: "solid" | "outline" | "white" }) {
  const styles = {
    solid: "bg-[#f5571c] text-white hover:bg-[#d9470f]",
    outline: "text-white ring-2 ring-inset ring-white/70 hover:bg-white hover:text-[#202020]",
    white: "bg-white text-[#202020] hover:bg-[#202020] hover:text-white",
  }[variant];
  return (
    <a href={href} className={`inline-flex items-center gap-2 rounded-full px-6 py-4 text-step-n1 font-bold uppercase tracking-wide transition ${styles}`}>
      <span className="cap-trim">{children}</span>
    </a>
  );
}

export default function Ontwerp1() {
  return (
    <div id="top" className="text-step-0">
      <DesignBar current={1} />
      <Header1 />

      {/* Hero: same set-up as today (full photo, centred text), with their own photos */}
      <section className="relative -mt-20 flex min-h-[92svh] items-center justify-center overflow-hidden pt-20 text-center text-white">
        <Image src={big.dance.src} alt={big.dance.alt} fill preload sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(12_12_12/0.65),rgb(12_12_12/0.45)_45%,rgb(12_12_12/0.8))]" />
        <div className="relative mx-auto max-w-3xl px-6 pb-48 sm:pb-28">
          <h1 className="rise text-[clamp(2.4375rem,1.5rem+3.2vw,3.8125rem)] leading-[1.15] font-bold tracking-tight">Welkom bij De Bron van het Levende Woord</h1>
          <p className="rise mx-auto mt-6 max-w-xl text-step-1 text-white/85 sm:text-step-1" style={{ "--d": "120ms" } as React.CSSProperties}>
            Kom meer te weten over het geloof in God de Vader, de Zoon en de Heilige Geest. Elke zondag ben je met je gezin van harte welkom.
          </p>
          <div className="rise mt-8 flex flex-wrap justify-center gap-4" style={{ "--d": "240ms" } as React.CSSProperties}>
            <Button href="#bezoek">Plan je bezoek</Button>
            <Button href="#samenkomsten" variant="outline">
              Samenkomsten
            </Button>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-8 px-6">
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 rounded-2xl bg-white/95 px-6 py-4 text-left shadow-2xl sm:flex-row">
            <NextService1 />
            <a href={site.mapsUrl} className="flex items-center gap-2 text-step-n1 font-bold text-[#f5571c] hover:underline">
              <PinIcon className="size-4" />
              {site.street}, {site.city}
            </a>
          </div>
        </div>
      </section>

      {/* Over ons + Wij komen samen: two columns, like today */}
      <section id="over-ons" className="mx-auto grid max-w-6xl gap-14 px-6 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <H2>Over De Bron van het Levende Woord</H2>
          <p className="mt-6 text-[#4a4a4f]">
            {about.statementStart} {about.statementAccent} {about.statementEnd}
          </p>
          {about.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-[#4a4a4f]">
              {p}
            </p>
          ))}
          <p className="mt-6 font-bold">{site.leaders}</p>
          <p className="text-[#4a4a4f]">{about.leadersText}</p>
        </Reveal>
        <Reveal delay={120}>
          <div id="bezoek" className="overflow-hidden rounded-3xl bg-[#f9f9f9]">
            <div className="relative aspect-[16/10]">
              <Image src={big.worship.src} alt={big.worship.alt} fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div className="p-8">
              <H2 className="!text-step-3">Wij komen samen</H2>
              <p className="mt-4 text-[#4a4a4f]">
                Wil je meer weten over het geloof in God als de Vader, de Zoon en de Heilige Geest? Dan ben je met je gezin van harte welkom bij ons. Kom en vier het feest met ons mee! Na de dienst drinken we graag samen een kopje koffie.
              </p>
              <div className="mt-6">
                <Button href={site.mapsUrl}>Plan je route</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Orange gradient band, like the newsletter band today, now for the weekly service */}
      <section id="diensten" className={`${gradient} relative overflow-hidden text-white`}>
        <div className="absolute -top-24 -right-24 size-96 rounded-full bg-white/10 blur-2xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 sm:px-8 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <H2>Dienst gemist? Kijk hem terug</H2>
            <p className="mt-6 max-w-md text-white/90">
              Elke week zetten we de dienst van zondag online. Zo kun je thuis, onderweg of samen met familie de prediking terugkijken.
            </p>
            <ul className="mt-8 space-y-4">
              {sermons.slice(1).map((s) => (
                <li key={s.title} className="flex items-center gap-4 rounded-xl bg-white/15 px-4 py-4">
                  <PlayIcon className="size-4 shrink-0" />
                  <span className="font-bold">{s.title}</span>
                  <span className="ml-auto hidden text-step-n1 text-white/80 sm:inline">{s.date}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <a href="#diensten" className="group relative block aspect-video overflow-hidden rounded-3xl shadow-[0_30px_60px_-25px_rgb(120_30_0/0.6)]">
              <Image src={big.preaching.src} alt={big.preaching.alt} fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.02]" />
              <div className="absolute inset-0 bg-black/35" />
              <span className="absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#f5571c] shadow-xl transition group-hover:scale-[1.02]">
                <PlayIcon className="ml-1 size-8" />
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-left">
                <span className="block text-step-n1 text-white/80">{sermons[0].date}</span>
                <span className="block text-step-1 font-bold">{sermons[0].title}</span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Samenkomsten: card grid like today, cleaner */}
      <section id="samenkomsten" className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6 text-center sm:px-8">
          <Reveal>
            <Badge>
              <CrossIcon className="size-6" />
            </Badge>
            <H2>Samenkomsten</H2>
            <p className="mx-auto mt-4 max-w-2xl text-[#4a4a4f]">
              Als gelovigen zijn we een gemeenschap die met blijdschap actief deelneemt aan het leven met Jezus Christus.
            </p>
            <p className="mt-4 italic text-[#7a7a80]">
              &ldquo;{scripture.text}&rdquo; <span className="not-italic font-bold text-[#f5571c]">{scripture.ref}</span>
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
            {gatherings.map((g, i) => (
              <Reveal key={g.id} delay={(i % 4) * 70}>
                <article className="h-full rounded-2xl bg-[#f9f9f9] p-6 ring-1 ring-black/5 transition hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-22px_rgb(32_32_32/0.45)]">
                  <h3 className="text-step-1 font-bold">
                    {g.title}
                    {g.audience && <span className=" text-[#7a7a80]"> {g.audience}</span>}
                  </h3>
                  <p className="mt-2 text-step-n1 font-bold text-[#e04d12]">
                    {g.when}
                    {g.time && <span className="block text-[#5b5b60]">{g.time}</span>}
                  </p>
                  <p className="mt-4 text-step-0 text-[#4a4a4f]">{g.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Agenda: the prikbord, filled automatically */}
      <section id="agenda" className="bg-[#f9f9f9] py-24">
        <div className="mx-auto max-w-6xl px-6 text-center sm:px-8">
          <Reveal>
            <Badge>
              <DoveIcon className="size-6" />
            </Badge>
            <H2>Prikbord</H2>
            <p className="mx-auto mt-4 max-w-xl text-[#4a4a4f]">De eerstvolgende samenkomsten en activiteiten. Altijd actueel.</p>
          </Reveal>
          <div className="text-left">
            <Agenda1 />
          </div>
        </div>
      </section>

      {/* Fotogalerij */}
      <section id="fotos" className="mx-auto max-w-6xl px-6 py-24 text-center sm:px-8">
        <Reveal>
          <H2>Fotogalerij</H2>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-4 md:grid-cols-4">
          {gallery.slice(0, 7).map((p, i) => (
            <Reveal key={p.src} delay={(i % 4) * 60} className={i === 0 ? "col-span-2 row-span-2" : ""}>
              <div className={`relative overflow-hidden rounded-2xl ${i === 0 ? "aspect-square md:aspect-auto md:h-full" : "aspect-[4/3]"}`}>
                <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(min-width:768px) 560px, 100vw" : "(min-width:768px) 280px, 50vw"} className="object-cover transition duration-700 hover:scale-[1.02]" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Ontstaan gemeente: two text columns, like today */}
      <section id="geloof" className="bg-[#f9f9f9] py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal className="text-center">
            <H2>Geboorte van de gemeente</H2>
            <p className="mx-auto mt-4 max-w-xl text-[#4a4a4f]">{story.intro}</p>
          </Reveal>
          <div className="mt-12 grid gap-x-16 gap-y-8 md:grid-cols-2">
            {story.steps.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) * 100}>
                <h3 className="font-bold">
                  <span className="text-[#f5571c]">{s.when}.</span> {s.title}
                </h3>
                <p className="mt-2 text-[#4a4a4f]">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Getuigenissen: dark photo band with white cards, like today */}
      <section className="relative overflow-hidden py-24 text-white">
        <Image src={big.redFlag.src} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[#141414]/85" />
        <div className="relative mx-auto max-w-6xl px-6 text-center sm:px-8">
          <Reveal>
            <H2>Getuigenissen</H2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <figure className="flex h-full flex-col rounded-3xl bg-white p-8 text-[#202020]">
                  <Badge>
                    <CrossIcon className="size-6" />
                  </Badge>
                  <blockquote className="flex-1 text-step-0 italic text-[#4a4a4f]">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-6 font-bold">{t.name}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Footer: orange gradient with contact and ANBI, like today */}
      <footer id="contact" className={`${gradient} text-white`}>
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image src={photos.logo.src} alt={photos.logo.alt} width={photos.logo.width} height={photos.logo.height} className="h-16 w-auto" />
            <p className="mt-6 text-white/90">Elke zondag om 10:00 uur ben je van harte welkom.</p>
          </div>
          <div>
            <h2 className="text-step-1 font-bold">Contact</h2>
            <ul className="mt-4 space-y-2">
              <li className="flex gap-2">
                <PinIcon className="mt-1 size-4 shrink-0" />
                <a href={site.mapsUrl} className="hover:underline">
                  {site.street}
                  <br />
                  {site.postcode} {site.city}
                </a>
              </li>
              <li className="flex gap-2">
                <PhoneIcon className="mt-1 size-4 shrink-0" />
                <a href={site.phoneHref} className="hover:underline">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <MailIcon className="mt-1 size-4 shrink-0" />
                <a href={`mailto:${site.email}`} className="break-all hover:underline">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
          <div id="geven">
            <h2 className="text-step-1 font-bold">ANBI en geven</h2>
            <p className="mt-4 text-white/90">
              {site.legalName}
              <br />
              KvK {site.kvk}, <abbr className="acronym" title="Rechtspersonen en Samenwerkingsverbanden Informatienummer">RSIN</abbr> {site.rsin}
            </p>
            <p className="mt-4 text-white/90">Giften aan onze gemeente zijn aftrekbaar van de belasting.</p>
            <a href="#geven" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-step-n1 font-bold uppercase tracking-wide text-[#e04d12] transition hover:bg-[#202020] hover:text-white">
              <span className="cap-trim">Doneren</span> <ArrowIcon className="size-4" />
            </a>
          </div>
          <nav aria-label="Footer">
            <h2 className="text-step-1 font-bold">Menu</h2>
            <ul className="mt-4 space-y-2">
              {designNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-white/90 hover:text-white hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="border-t border-white/25 px-6 py-6 text-center text-step-n1 text-white/80">
          © {new Date().getFullYear()} {site.name}
        </p>
      </footer>
    </div>
  );
}
