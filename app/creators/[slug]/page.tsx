import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { creators, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return creators.map((c) => ({ slug: c.slug }));
}

// Per-creator share image: /public/og/<slug>.png (1200x630). Falls back to the site-wide image if missing.
const ogImageFor = (slug: string) =>
  existsSync(path.join(process.cwd(), "public", "og", `${slug}.png`)) ? `/og/${slug}.png` : "/og.png";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = creators.find((x) => x.slug === slug);
  if (!c) return {};
  const title = `${c.name} | ${c.niche}`;
  const description = c.tagline ?? `${c.name} (${c.handle}) is a ${c.niche} creator on ${site.name}.`;
  const url = `/creators/${c.slug}`;
  const image = { url: ogImageFor(c.slug), width: 1200, height: 630, alt: `${c.name}, ${c.niche} creator` };
  return {
    title: { absolute: `${title} | ${site.short}` },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type: "profile", locale: "en_GB", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function CreatorPage({ params }: Props) {
  const { slug } = await params;
  const c = creators.find((x) => x.slug === slug);
  if (!c) notFound();

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: c.name,
    alternateName: c.handle,
    description: c.tagline ?? c.niche,
    jobTitle: c.niche,
    url: `${site.url}/creators/${c.slug}`,
    ...(c.image ? { image: `${site.url}${c.image}` } : {}),
    ...(c.tiktok ? { sameAs: [c.tiktok] } : {}),
    memberOf: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
    <JsonLd data={person} />
    <Header />
    <main id="main" className="container-x py-12 md:py-20">
      <Link href="/#creators" className="btn btn-ghost !py-2">&larr; All creators</Link>

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-start">
        <div
          className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl"
          style={{ background: `linear-gradient(160deg, ${c.from}, ${c.to})` }}
        >
          {c.image && (
            <Image src={c.image} alt={`${c.name}, ${c.niche} creator`} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          )}
        </div>

        <div>
          <span className="rounded-full bg-ink px-3 py-1 text-sm font-semibold text-paper">{c.niche}</span>
          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">{c.name}</h1>
          <p className="mt-2 text-lg text-ink/70">{c.handle}{c.views ? ` · ${c.views} views` : ""}</p>
          {c.tagline && <p className="mt-6 font-display text-2xl font-bold">{c.tagline}</p>}

          {c.bio?.map((p, i) => (
            <p key={i} className="mt-5 max-w-prose leading-relaxed text-ink/80">{p}</p>
          ))}

          {c.highlights && c.highlights.length > 0 && (
            <ul className="mt-8 space-y-2">
              {c.highlights.map((h) => (
                <li key={h} className="border-l-4 border-coral pl-3 font-medium">{h}</li>
              ))}
            </ul>
          )}

          <div className="mt-10 flex flex-wrap gap-3">
            {c.tiktok && (
              <a href={c.tiktok} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">View on TikTok</a>
            )}
            <a href={site.applyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Apply to join</a>
          </div>
        </div>
      </div>
    </main>
    <Footer />
    </>
  );
}
