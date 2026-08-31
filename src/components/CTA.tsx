import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-neutral-950 px-6 py-24 text-white lg:px-8 lg:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
          Ready to cook?
        </p>

        <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
          Your kitchen.
          <br />
          A taste of Sri Lanka.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/65">
          Book a hands-on Sri Lankan cooking experience and learn how to
          create the flavours yourself.
        </p>

        <Link
          href="/book"
          className="mt-9 inline-flex rounded-full bg-amber-400 px-7 py-4 text-sm font-semibold text-black transition hover:bg-amber-300"
        >
          Book Your Experience
        </Link>
      </div>
    </section>
  );
}