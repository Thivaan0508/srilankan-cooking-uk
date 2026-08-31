import Link from "next/link";

export default function About() {
  return (
    <section className="bg-[#f7f5ef] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        {/* Image */}
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-neutral-300">
            <div className="flex h-full items-center justify-center p-10 text-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">
                  Sri Lankan Food & Culture
                </p>
                <p className="mt-3 text-sm text-neutral-500">
                  Replace with authentic photography of the cooking experience.
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-neutral-950 px-6 py-5 text-white shadow-xl sm:block">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
              From Sri Lanka
            </p>
            <p className="mt-2 text-lg font-semibold">
              Cook. Share. Enjoy.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
            About Ceylon
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
            Sri Lankan food is meant to be shared.
          </h2>

          <p className="mt-6 text-lg leading-8 text-neutral-600">
            Sri Lankan cooking is about more than recipes. It is about
            generous tables, fragrant spices, fresh ingredients and the people
            you share the food with.
          </p>

          <p className="mt-5 leading-8 text-neutral-600">
            At Ceylon, we bring that spirit into your kitchen through
            hands-on cooking experiences inspired by the food and traditions of
            Sri Lanka.
          </p>

          <p className="mt-5 leading-8 text-neutral-600">
            You won't simply watch someone cook. You'll learn the techniques,
            work with the ingredients, build the flavours yourself and sit
            down to enjoy what you've created.
          </p>

          <Link
            href="/about"
            className="mt-8 inline-flex rounded-full bg-neutral-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            Discover Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}