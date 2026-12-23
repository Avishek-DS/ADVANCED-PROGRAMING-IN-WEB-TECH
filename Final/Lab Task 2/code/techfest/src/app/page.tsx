import Link from "next/link";
import HomeEvents from "./components/HomeEvents";

export default function TechFestHomePage() {
  return (
    <>
      <section className="fest-hero">
        <p className="mb-2 text-sm font-semibold text-sky-100">January 10–13 · AIUB campus</p>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">AIUB Tech Fest 2026</h1>
        <p className="mt-3 max-w-xl text-base text-sky-50">
          Compete in coding events, learn at hands-on workshops and explore student projects.
        </p>
        <Link
          href="/techfest/register"
          className="hero-link"
        >
          Register now
        </Link>
      </section>

      <HomeEvents />
    </>
  );
}
