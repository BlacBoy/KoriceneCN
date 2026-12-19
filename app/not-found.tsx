import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="container-x py-32">
        <h1 className="text-5xl font-extrabold">Page not found</h1>
        <p className="mt-4 text-ink/75">That link does not go anywhere. Head back to the homepage.</p>
        <Link href="/" className="btn btn-primary mt-8">Go home</Link>
      </main>
      <Footer />
    </>
  );
}
