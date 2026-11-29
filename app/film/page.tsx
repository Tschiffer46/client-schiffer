import type { Metadata } from "next";
import { filmer, youtubeKanal } from "@/content/filmer";

export const metadata: Metadata = { title: "Film" };

export default function Film() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink tracking-tight mb-3">
        Film
      </h1>
      <p className="text-lg text-stone-700 mb-12">
        Filmer vi lagt upp — mest Pima.{" "}
        <a
          href={youtubeKanal}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline underline-offset-2"
        >
          Fler på Lasses YouTube-kanal<span className="sr-only"> (öppnas i ny flik)</span>
        </a>
      </p>

      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filmer.map((v) => (
          <li key={v.id} className="rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm">
            <div className="aspect-video bg-stone-900">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                title={v.titel}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="px-4 py-3 font-medium text-ink">{v.titel}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
