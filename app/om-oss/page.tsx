import type { Metadata } from "next";
import Link from "next/link";
import { familjen, husdjur } from "@/content/familjen";

export const metadata: Metadata = {
  title: "Om oss",
  description: "Familjen Schiffer — Lasse, Thomas och familjen i Rydebäck och Helsingborg.",
};

export default function OmOss() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink tracking-tight mb-3">
        Om oss
      </h1>
      <p className="text-lg text-stone-700 mb-12 max-w-2xl">
        Familjen Schiffer bor längs Öresundskusten i västra Skåne — i Rydebäck
        och Helsingborg.
      </p>

      <ul className="grid sm:grid-cols-2 gap-5 mb-16">
        {familjen.map((m) => (
          <li
            key={m.namn}
            id={m.namn.toLowerCase()}
            className="scroll-mt-24 border border-stone-200 rounded-2xl p-6 bg-white shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 shrink-0 rounded-full bg-accent-soft text-accent font-display text-xl font-semibold flex items-center justify-center"
                aria-hidden="true"
              >
                {m.namn.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h2 className="font-display text-xl font-semibold text-ink">{m.namn}</h2>
                  {m.ort && (
                    <span className="text-xs text-stone-600 bg-stone-100 rounded-full px-3 py-1">
                      {m.ort}
                    </span>
                  )}
                </div>
                <p className="text-accent text-sm font-medium mt-1">{m.roll}</p>
                {m.detalj && <p className="text-stone-600 text-sm mt-1">{m.detalj}</p>}
                {m.lank && (
                  <Link
                    href={m.lank}
                    className="inline-block mt-3 text-sm font-medium text-accent hover:text-accent-dark"
                  >
                    Läs mer om {m.namn} &rarr;
                  </Link>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      {husdjur && (
        <div className="border-t border-stone-200 pt-10">
          <h2 className="font-display text-xl font-semibold text-ink mb-3">Husdjur</h2>
          <p className="text-stone-700">
            {husdjur}{" "}
            <Link href="/film" className="text-accent underline underline-offset-2">
              Till filmerna
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}
