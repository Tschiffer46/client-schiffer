import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col sm:flex-row gap-6 sm:items-center sm:justify-between text-sm text-stone-600">
        <p>
          <span className="font-display text-base font-semibold text-ink">Familjen Schiffer</span>
          <span className="mx-2" aria-hidden="true">·</span>
          Rydebäck & Helsingborg
        </p>
        <nav aria-label="Sidfot" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/om-oss" className="hover:text-ink">Om oss</Link>
          <Link href="/lasse" className="hover:text-ink">DJ Lasse</Link>
          <Link href="/film" className="hover:text-ink">Film</Link>
          <a href="https://seatower.schiffer.se" className="hover:text-ink">Havstornet</a>
          <Link href="/familjearkiv" className="hover:text-ink">Familjearkiv</Link>
        </nav>
      </div>
    </footer>
  );
}
