import Image from "next/image";
import Link from "next/link";
import { startsidan } from "@/content/startsidan";
import { bilder } from "@/content/bilder";
import { familjen } from "@/content/familjen";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-16 sm:pt-16 sm:pb-24 grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-center">
        <div className="animate-fade-in">
          <p className="text-accent text-sm font-semibold tracking-[0.18em] uppercase mb-4">
            www.schiffer.se
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-semibold text-ink leading-[1.05] tracking-tight mb-6">
            {startsidan.rubrik}
          </h1>
          <p className="text-xl sm:text-2xl text-stone-800 leading-snug mb-4 font-display">
            {startsidan.ingress}
          </p>
          <p className="text-lg text-stone-700 leading-relaxed mb-8 max-w-xl">
            {startsidan.brodtext}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/om-oss"
              className="inline-flex items-center bg-accent text-white px-6 py-3 rounded-full text-[15px] font-medium hover:bg-accent-dark transition-colors"
            >
              Om oss &rarr;
            </Link>
            <Link
              href="/lasse"
              className="inline-flex items-center border border-stone-300 bg-white text-ink px-6 py-3 rounded-full text-[15px] font-medium hover:border-accent hover:text-accent transition-colors"
            >
              DJ Lasse
            </Link>
          </div>
        </div>
        <figure className="relative">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl shadow-stone-900/10 ring-1 ring-stone-900/5">
            <Image
              src={startsidan.bild}
              alt={startsidan.bildtext}
              fill
              priority
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm text-stone-600">
            {startsidan.bildtext}
          </figcaption>
        </figure>
      </section>

      {/* Vilka vi är */}
      <section className="bg-white border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 py-16 sm:py-20">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-3xl font-semibold text-ink tracking-tight">
              Familjen
            </h2>
            <Link href="/om-oss" className="text-accent font-medium hover:text-accent-dark text-[15px]">
              Alla &rarr;
            </Link>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {familjen.map((m) => (
              <li key={m.namn} className="rounded-2xl bg-paper border border-stone-200 p-5">
                <div
                  className="w-11 h-11 rounded-full bg-accent-soft text-accent font-display text-lg font-semibold flex items-center justify-center mb-3"
                  aria-hidden="true"
                >
                  {m.namn.charAt(0)}
                </div>
                <p className="font-display text-lg font-semibold text-ink">
                  {m.lank ? (
                    <Link href={m.lank} className="hover:text-accent">
                      {m.namn}
                    </Link>
                  ) : (
                    m.namn
                  )}
                </p>
                <p className="text-sm text-stone-600 leading-snug">{m.roll}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Bildremsa */}
      <section className="max-w-6xl mx-auto px-4 py-16 sm:py-20" aria-labelledby="ogonblick">
        <h2 id="ogonblick" className="font-display text-3xl font-semibold text-ink tracking-tight mb-8">
          Ögonblick
        </h2>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {bilder.map((b, i) => (
            <li
              key={b.fil}
              className={`relative overflow-hidden rounded-2xl bg-stone-200 ${
                i === 0 ? "md:row-span-2 aspect-square md:aspect-auto" : "aspect-square"
              }`}
            >
              <Image
                src={b.fil}
                alt={b.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Familjearkivet */}
      <section className="max-w-6xl mx-auto px-4 pb-8">
        <div className="relative overflow-hidden rounded-3xl bg-accent-dark text-white p-8 sm:p-12">
          <div className="max-w-2xl relative">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-sky-200 mb-3">
              Familjearkivet · kräver lösenord
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-4 leading-tight">
              Vår historia sträcker sig genom fyra länder och fem generationer
            </h2>
            <p className="text-sky-100 text-lg leading-relaxed mb-8">
              Revolutionen i Ungern 1956, en flykt genom Europa, krigsbarn i Norge
              — och mysterier som ännu inte är lösta. Släktträdet, tidslinjen och
              berättelserna finns samlade i arkivet.
            </p>
            <Link
              href="/familjearkiv"
              className="inline-flex items-center gap-2 bg-white text-accent-dark px-6 py-3 rounded-full text-[15px] font-semibold hover:bg-sky-50 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              Öppna familjearkivet
            </Link>
          </div>
          <svg
            className="absolute -right-10 -bottom-16 w-80 h-80 text-white/5"
            viewBox="0 0 32 32"
            aria-hidden="true"
          >
            <circle cx="16" cy="9" r="3" fill="currentColor" />
            <circle cx="10.5" cy="24" r="2.6" fill="currentColor" />
            <circle cx="21.5" cy="24" r="2.6" fill="currentColor" />
            <path d="M16 12v4M10.5 22v-3.2a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2V22" stroke="currentColor" strokeWidth="1.8" fill="none" />
          </svg>
        </div>
      </section>
    </>
  );
}
