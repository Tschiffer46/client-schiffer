import type { Metadata } from "next";
import Image from "next/image";
import { lasse } from "@/content/lasse";

export const metadata: Metadata = {
  title: "DJ Lasse",
  description: lasse.ingress,
};

export default function Lasse() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-[1fr_320px] gap-10 items-start mb-16">
        <div>
          <p className="text-accent text-sm font-semibold tracking-[0.18em] uppercase mb-3">
            Lasse
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink tracking-tight mb-5">
            {lasse.rubrik}
          </h1>
          <p className="text-lg text-stone-700 leading-relaxed mb-6 max-w-xl">
            {lasse.ingress}
          </p>
          <a
            href={lasse.bluesky}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-stone-300 bg-white px-5 py-2.5 rounded-full text-[15px] font-medium text-ink hover:border-accent hover:text-accent transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#1185fe" aria-hidden="true">
              <path d="M5.2 3.6C7.9 5.6 10.8 9.7 12 12c1.2-2.3 4.1-6.4 6.8-8.4 2-1.4 5.2-2.6 5.2 1 0 .7-.4 6-.7 6.9-.9 3.2-4.2 4-7.1 3.5 5.1.9 6.4 3.7 3.6 6.6-5.3 5.4-7.6-1.4-8.2-3.1L12 17l-.6 1.5c-.6 1.7-2.9 8.5-8.2 3.1-2.8-2.9-1.5-5.7 3.6-6.6-2.9.5-6.2-.3-7.1-3.5C-.6 10.6-1 5.3-1 4.6c0-3.6 3.2-2.4 5.2-1z" transform="translate(1 0) scale(0.92)" />
            </svg>
            Lasse på Bluesky
            <span className="sr-only">(öppnas i ny flik)</span>
          </a>
        </div>
        <figure>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden ring-1 ring-stone-900/5 shadow-md">
            <Image src={lasse.bild} alt={lasse.bildtext} fill sizes="320px" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-sm text-stone-600">{lasse.bildtext}</figcaption>
        </figure>
      </div>

      <section id="dj" className="scroll-mt-24 rounded-3xl bg-ink text-white p-8 sm:p-10 mb-16 grid sm:grid-cols-[220px_1fr] gap-8 items-center">
        <Image
          src={lasse.logga}
          alt="DJ Lasse — logotyp"
          width={440}
          height={279}
          className="w-full max-w-[220px] h-auto"
        />
        <div>
          <h2 className="font-display text-2xl font-semibold mb-2">Vi spelar — ni dansar</h2>
          <p className="text-stone-300 leading-relaxed">
            Musik, teknik och mer än 20 år bakom mixerbordet — från
            radiostudion till dansgolvet.
          </p>
        </div>
      </section>

      <section aria-labelledby="radio">
        <h2 id="radio" className="font-display text-3xl font-semibold text-ink tracking-tight mb-2">
          Radiokarriären
        </h2>
        <p className="text-stone-600 mb-8">Lite (gamla) ljudprov från radiotiden.</p>
        <div className="grid sm:grid-cols-2 gap-6">
          {lasse.radioklipp.map((k) => (
            <div key={k.sparId} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
              <h3 className="font-medium text-ink mb-3">{k.titel}</h3>
              <iframe
                title={`${k.titel} — ljudklipp på SoundCloud`}
                width="100%"
                height="166"
                loading="lazy"
                allow="autoplay"
                className="rounded-lg"
                src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(
                  `https://api.soundcloud.com/tracks/${k.sparId}`
                )}&color=%232c5f8a&show_artwork=true`}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
