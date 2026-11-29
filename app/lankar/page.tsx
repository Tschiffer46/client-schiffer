import type { Metadata } from "next";
import { lankar } from "@/content/lankar";

export const metadata: Metadata = { title: "Länkar" };

export default function Lankar() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink tracking-tight mb-3">
        Länkar
      </h1>
      <p className="text-lg text-stone-700 mb-12">Sidor som hör till oss eller som vi vill lyfta fram.</p>

      <ul className="flex flex-col gap-4">
        {lankar.map((l) => (
          <li key={l.url}>
            <a
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-stone-200 rounded-2xl p-6 bg-white shadow-sm hover:border-accent hover:shadow-md transition-all group"
            >
              <div className="flex items-center justify-between gap-4 mb-1">
                <h2 className="font-display text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                  {l.titel}
                  <span className="sr-only"> (öppnas i ny flik)</span>
                </h2>
                <span className="text-stone-500 group-hover:text-accent transition-colors text-lg" aria-hidden="true">
                  &nearr;
                </span>
              </div>
              <p className="text-stone-600 text-[15px]">{l.beskrivning}</p>
              <p className="text-stone-500 text-sm mt-2">{l.url.replace(/^https?:\/\//, "")}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
