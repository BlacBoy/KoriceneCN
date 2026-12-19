import Link from "next/link";
import Image from "next/image";
import { nav, site } from "@/lib/site";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="container-x flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label={`${site.short} home`}>
          <Image src="/logo-full.png" alt={site.name} width={600} height={528} priority className="h-16 w-auto" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="font-medium hover:text-coral-deep">{n.label}</a>
          ))}
          <a href={site.applyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary !py-2">Apply</a>
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
