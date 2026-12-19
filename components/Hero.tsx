import Image from "next/image";
import { site, creators } from "@/lib/site";

// Hero tiles use the first four creators in lib/site.ts (photo + handle).
const layout = [
  { r: "-6deg", delay: "0s", cls: "left-0 top-0 z-10" },
  { r: "4deg", delay: ".15s", cls: "right-0 top-[4%] z-20" },
  { r: "5deg", delay: ".3s", cls: "left-0 top-[52%] z-20" },
  { r: "-4deg", delay: ".45s", cls: "right-0 top-[51%] z-10" },
];

export default function Hero() {
  return (
    <section className="container-x grid items-center gap-12 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
      <div>
        <h1 className="text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
          {site.tagline}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
          Koricene gives your TikTok the full studio treatment: scroll-stopping content, a polished profile, a brand people
          remember and a game plan for what to post (and when to go LIVE). Less guessing, more glowing up. ✨
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.applyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Apply to join</a>
          <a href="#services" className="btn btn-ghost">See what we do</a>
        </div>
      </div>

      <div className="relative mx-auto aspect-[4/5] w-full max-w-md" aria-hidden="true">
        {creators.slice(0, 4).map((c, i) => {
          const t = layout[i];
          return (
            <div
              key={c.slug}
              style={{ ["--r" as string]: t.r, animationDelay: t.delay, background: `linear-gradient(160deg, ${c.from}, ${c.to})` }}
              className={`absolute aspect-[3/4] w-[44%] animate-rise overflow-hidden rounded-[24px] border-4 border-ink shadow-2xl ${t.cls}`}
            >
              {c.image && (
                <Image src={c.image} alt="" fill priority={i < 2} sizes="(min-width: 768px) 200px, 40vw" className="object-cover" />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-8 text-white">
                <p className="font-display text-xs font-bold sm:text-sm">{c.handle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
