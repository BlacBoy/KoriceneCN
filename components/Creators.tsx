import Link from "next/link";
import Image from "next/image";
import { creators } from "@/lib/site";

export default function Creators() {
  return (
    <section id="creators" className="container-x py-20 md:py-28">
      <h2 className="max-w-2xl text-4xl font-extrabold sm:text-5xl">Meet Some Creators</h2>
      <ul className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {creators.map((c) => (
          <li key={c.slug}>
            <Link href={`/creators/${c.slug}`} className="group block">
              <div
                className="relative flex aspect-[3/4] items-end overflow-hidden rounded-3xl p-4 text-white"
                style={{ background: `linear-gradient(160deg, ${c.from}, ${c.to})` }}
              >
                {c.image && (
                  <Image
                    src={c.image}
                    alt={`${c.name}, ${c.niche} creator`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <span className="relative rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold">{c.niche}</span>
              </div>
              <p className="mt-3 font-display text-lg font-bold group-hover:text-coral-deep">{c.name}</p>
              <p className="text-sm text-ink/70">{c.handle}{c.views ? ` · ${c.views} views` : ""}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
