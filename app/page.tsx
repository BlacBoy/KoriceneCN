import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Creators from "@/components/Creators";
import Faq from "@/components/Faq";
import Apply from "@/components/Apply";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo-full.png`,
  description: site.description,
  email: site.email,
  sameAs: [site.tiktok],
};

export default function Home() {
  return (
    <>
      <JsonLd data={organization} />
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Process />
        <Creators />
        <Faq />
        <Apply />
      </main>
      <Footer />
    </>
  );
}
