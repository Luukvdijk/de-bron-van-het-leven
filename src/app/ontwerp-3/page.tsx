import Image from "next/image";
import type { CSSProperties } from "react";
import { DesignBar } from "@/components/designs/DesignBar";
import { ArrowIcon, PinIcon } from "@/components/Icons";
import { about, big, designNav, photos, scripture, site, story } from "@/content";
import { Gatherings3, NextService3, Prikbord3 } from "./Agenda3";
import { Header3 } from "./Header3";
import { Gallery3, Sermons3, Testimonials3 } from "./Interactive3";
import { Motion3 } from "./Motion3";

/** A point on the path of the cloth: place and width it with classes. `calm` darkens it for white text. */
function Cloth({ className, calm = 0 }: { className: string; calm?: number }) {
  return <i data-cloth={calm} aria-hidden="true" className={className} />;
}

const wrap = "relative z-[2] mx-auto max-w-7xl px-6 sm:px-8";
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const title = ["Welkom", "bij", "De\u00a0Bron", "van", "het", "Levende", "Woord"];
const statement = [
  ...about.statementStart.split(" ").map((w) => ({ w, hot: false })),
  ...about.statementAccent.split(" ").map((w) => ({ w, hot: true })),
  ...about.statementEnd.split(" ").map((w) => ({ w, hot: false })),
];

export default function Ontwerp3() {
  return (
    <div id="top" data-page className="relative isolate overflow-x-clip text-step-0">
      <a href="#main" className="d3-btn !fixed top-2 left-2 z-[70] -translate-y-20 focus:translate-y-0">
        Naar de inhoud
      </a>
      <DesignBar current={3} />
      <Header3 />
      <Motion3 />

      <main id="main">
        {/* The orange cloth in this photo is where the drawn cloth begins */}
        <section className="on-dark relative -mt-20 bg-[#1d1512] text-white md:min-h-[max(100svh-2.75rem,42rem)]">
          <div className="relative h-[62svh] overflow-hidden md:absolute md:inset-0 md:h-auto">
            <Image
              data-cloth-photo
              src={big.dance.src}
              alt={big.dance.alt}
              fill
              preload
              sizes="(min-width:768px) 100vw, 120vw"
              className="d3-settle object-cover object-[27%_60%] md:object-[50%_60%]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(20_12_8/0.7),transparent_30%),linear-gradient(0deg,#1d1512,transparent_35%)] md:bg-[linear-gradient(180deg,rgb(20_12_8/0.7),transparent_28%),linear-gradient(300deg,rgb(20_12_8/0.94)_18%,rgb(20_12_8/0.72)_40%,transparent_66%)]" />
          </div>
          <div className={`${wrap} flex flex-col justify-end pt-4 pr-20 pb-16 md:min-h-[max(100svh-2.75rem,42rem)] md:items-end md:pt-32 md:pr-8 md:pb-16`}>
            <div className="md:w-[56%]">
              <h1 className="d3-display">
                {title.map((word, i) => (
                  <span key={i}>
                    <span className="d3-line" style={{ "--i": i } as CSSProperties}>
                      <span>{word}</span>
                    </span>{" "}
                  </span>
                ))}
              </h1>
              <p className="d3-in mt-6 max-w-[34rem] text-step-1 text-white/90" style={delay(500)}>
                Kom meer te weten over het geloof in God de Vader, de Zoon en de Heilige Geest. Je bent met je gezin van harte welkom.
              </p>
              <div className="d3-in mt-8 flex flex-wrap items-center gap-x-8 gap-y-6" style={delay(620)}>
                <a href="#bezoek" className="d3-btn">
                  <span className="cap-trim">Plan je bezoek</span> <ArrowIcon className="size-5" />
                </a>
                <NextService3 />
              </div>
            </div>
          </div>
          <Cloth className="top-[calc(62svh+4rem)] right-[-8px] w-14 md:top-[calc(100%+4rem)] md:right-auto md:left-[17%] md:w-[clamp(9rem,16vw,16rem)]" />
        </section>

        <section id="over-ons" className="relative pt-24 pb-16 md:pt-40">
          <Cloth className="top-40 right-[-20px] w-12 md:top-[32rem] md:right-auto md:left-[4%] md:w-[clamp(6rem,11vw,11rem)]" />
          <div className={wrap}>
            <div className="pr-8 md:ml-[33.33%] md:pr-0">
              <h2 className="d3-h2 max-w-[17em] !leading-[1.12]">
                {statement.map(({ w, hot }, i) => (
                  <span key={i}>
                    <span data-word className={hot ? "text-[#d2430b]" : undefined}>
                      {w}
                    </span>{" "}
                  </span>
                ))}
              </h2>
              <div className="mt-12 grid gap-8 md:grid-cols-2" data-rise="children">
                {about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-8 max-w-[34rem]" data-rise>
                <strong>{site.leaders}</strong>. {about.leadersText}
              </p>
            </div>

            <div id="bezoek" className="mt-24 grid items-center gap-8 md:mt-32 md:grid-cols-12">
              <div className="relative aspect-[3/2] overflow-hidden rounded-3xl md:col-span-7 md:col-start-1" data-unfurl="0">
                <Image src={big.worship.src} alt={big.worship.alt} fill sizes="(min-width:768px) 720px, 100vw" className="object-cover" />
              </div>
              <div className="pr-8 md:col-span-5 md:pr-0 md:pl-8" data-rise="children">
                <h2 className="d3-h2">Wij komen samen</h2>
                <p className="mt-6 text-step-1">Elke zondag om 10:00 uur. Kom en vier het feest met ons mee, en blijf na de dienst voor koffie en een broodje.</p>
                <p className="mt-6 flex items-start gap-2">
                  <PinIcon className="mt-0.5 size-5 shrink-0 text-[var(--deep)]" />
                  {site.street}, {site.postcode} {site.city}
                </p>
                <a href={site.mapsUrl} className="d3-btn mt-8">
                  <span className="cap-trim">Plan je route</span> <ArrowIcon className="size-5" />
                </a>
              </div>
            </div>
          </div>
          <Cloth className="right-[-20px] bottom-24 w-12 md:right-auto md:left-[14%] md:w-[clamp(4rem,12vw,12rem)]" />
        </section>

        {/* The cloth opens into the orange band of the current site */}
        <section id="diensten" className="cloth-open on-dark relative pt-56 pb-40 text-white md:pt-72 md:pb-56">
          <Cloth calm={1} className="top-44 left-[-55%] w-[300%] md:top-60 md:left-[-80%] md:w-[200%]" />
          <Cloth calm={1} className="bottom-32 left-[-55%] w-[300%] md:bottom-44 md:left-[-23%] md:w-[200%]" />
          <div className={wrap}>
            <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end" data-rise="children">
              <h2 className="d3-h2">Dienst gemist? Kijk hem terug</h2>
              <p className="max-w-[30rem] text-step-1 md:justify-self-end">
                De dienst van zondag staat hier elke week vanzelf, rechtstreeks van ons YouTube-kanaal.
              </p>
            </div>
            <Sermons3 />
          </div>
        </section>

        <section id="samenkomsten" className="relative pt-24 pb-24">
          <Cloth className="top-0 right-[-10%] w-32 md:right-[14%] md:w-[clamp(9rem,18vw,18rem)]" />
          <Cloth className="top-72 right-[-10%] w-20 md:right-[7%] md:w-[clamp(7rem,13vw,13rem)]" />
          <div className={wrap}>
            <div className="max-w-2xl pr-10 md:pr-0" data-rise="children">
              <h2 className="d3-h2">Samenkomsten</h2>
              <p className="mt-6 text-step-1">Als gelovigen zijn we een gemeenschap die met blijdschap actief deelneemt aan het leven met Jezus Christus.</p>
              <p className="mt-4 italic text-[var(--muted)]">
                &ldquo;{scripture.text}&rdquo; <span className="whitespace-nowrap not-italic">{scripture.ref}</span>
              </p>
            </div>
            <Gatherings3 />
          </div>
          <Cloth className="top-[58%] left-[34%] w-[clamp(6rem,16vw,15rem)]" />
        </section>

        <section id="agenda" className="relative pt-16 pb-32">
          <Cloth className="top-40 right-[-14%] w-28 md:right-[10%] md:w-[clamp(6rem,14vw,14rem)]" />
          <div className={wrap}>
            <div className="pr-10 md:pr-0" data-rise="children">
              <h2 className="d3-h2">Prikbord</h2>
              <p className="mt-6 max-w-lg text-step-1">De eerstvolgende samenkomsten en activiteiten. Altijd actueel.</p>
            </div>
            <Prikbord3 />
          </div>
          <Cloth className="right-[-8%] bottom-24 w-20 md:right-auto md:left-[6%] md:w-[clamp(5rem,12vw,12rem)]" />
        </section>

        <section id="fotos" className="relative pt-16 pb-32">
          <div className={wrap}>
            <h2 className="d3-h2 md:text-right" data-rise>
              Fotogalerij
            </h2>
            <Gallery3 />
          </div>
          <Cloth className="bottom-40 left-4 w-8 md:right-[12%] md:left-auto md:w-[clamp(5rem,10vw,10rem)]" />
        </section>

        {/* The cloth is the timeline */}
        <section id="verhaal" className="relative pt-16 pb-32">
          <div className={`${wrap} !pl-16 md:!pl-8`} data-rise="children">
            <h2 className="d3-h2 md:max-w-[50%]">Geboorte van de gemeente</h2>
            <p className="mt-6 max-w-[26rem] text-step-1">{story.intro}</p>
          </div>
          <div className="relative mt-20">
            <Cloth className="top-0 left-4 w-8 md:left-1/2 md:w-14 md:-translate-x-1/2" />
            <ol className={`${wrap} grid gap-16 !pl-16 md:gap-8 md:!pl-8`}>
              {story.steps.map((s, i) => (
                <li key={s.title} className={`md:w-[calc(50%-6rem)] ${i % 2 ? "md:ml-auto" : ""}`} data-rise>
                  <p className="font-bold text-[#b53a0a]">{s.when}</p>
                  <h3 className="mt-1 text-step-3 font-bold tracking-[-0.03em]">{s.title}</h3>
                  <p className="mt-4">{s.text}</p>
                </li>
              ))}
            </ol>
            <Cloth className="bottom-0 left-4 w-8 md:left-1/2 md:w-14 md:-translate-x-1/2" />
            <Cloth className="bottom-[-9rem] left-4 w-8 md:left-1/2 md:w-14 md:-translate-x-1/2" />
          </div>
        </section>

        <section className="on-dark relative z-[2] overflow-hidden bg-[#1d1512] py-24 text-white md:py-32">
          <Image src={big.redFlag.src} alt="" fill sizes="100vw" className="object-cover opacity-20" />
          <div className={wrap}>
            <h2 className="d3-h2 mb-12">Getuigenissen</h2>
            <Testimonials3 />
          </div>
        </section>
      </main>

      <footer id="contact" className="cloth-open on-dark relative pt-72 pb-8 text-white">
        <Cloth className="top-0 left-[60%] w-[clamp(6rem,14vw,14rem)]" />
        <Cloth calm={1} className="top-60 left-[-85%] w-[300%] md:left-[-33%] md:w-[200%]" />
        <Cloth calm={1} className="bottom-[-200px] left-[-85%] w-[300%] md:left-[-33%] md:w-[200%]" />
        <div className={wrap}>
          <div className="grid gap-8 md:grid-cols-2 md:items-end" data-rise="children">
            <h2 className="d3-display">Tot zondag!</h2>
            <div className="md:justify-self-end">
              <a href={site.mapsUrl} className="d3-btn d3-btn--white">
                <span className="cap-trim">Plan je route</span> <ArrowIcon className="size-5" />
              </a>
            </div>
          </div>
          <div className="mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4" data-rise="children">
            <div>
              <Image src={photos.logo.src} alt={photos.logo.alt} width={photos.logo.width} height={photos.logo.height} sizes="160px" className="h-20 w-auto brightness-0 invert" />
            </div>
            <div>
              <h3 className="text-step-1 font-bold">Contact</h3>
              <address className="mt-4 grid justify-items-start gap-2 not-italic">
                <span>
                  {site.street}
                  <br />
                  {site.postcode} {site.city}
                </span>
                <a href={site.phoneHref} className="d3-text py-1">
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="d3-text py-1 break-all">
                  {site.email}
                </a>
              </address>
            </div>
            <div id="geven">
              <h3 className="text-step-1 font-bold">Geven</h3>
              <p className="mt-4">
                {site.legalName} is een ANBI. Je gift is aftrekbaar van de belasting.
              </p>
              <p className="mt-2">
                KvK {site.kvk}, <abbr className="acronym no-underline" title="Rechtspersonen en Samenwerkingsverbanden Informatienummer">RSIN</abbr> {site.rsin}
              </p>
            </div>
            <nav aria-label="Voettekst">
              <h3 className="text-step-1 font-bold">Menu</h3>
              <ul className="mt-4 grid gap-1">
                {designNav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="d3-text inline-block py-1">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <p className="mt-20">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </footer>
    </div>
  );
}
