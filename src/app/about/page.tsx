import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-[#f7f5ef] text-neutral-950">

      {/* HERO */}
      <section className="bg-neutral-950 px-6 pb-20 pt-40 text-white lg:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            About Ceylon
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Bringing the Sri Lankan table to the UK.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            Food is one of the simplest ways to experience another culture.
            We want to make that experience personal.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="px-6 py-20 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
              Our philosophy
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Food is meant to bring people together.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-neutral-600">
            <p>
              Sri Lankan cooking is deeply connected to family, hospitality
              and sharing. Recipes are passed between generations and meals
              are rarely just about one dish.
            </p>

            <p>
              Ceylon was created to share that part of Sri Lankan culture
              through hands-on cooking experiences in the UK.
            </p>

            <p>
              Instead of simply demonstrating recipes, we want guests to get
              involved — touching the ingredients, learning the techniques,
              understanding the spices and cooking the food themselves.
            </p>

            <p>
              The goal is simple: leave with a great meal, a few new skills
              and a better understanding of Sri Lankan food.
            </p>
          </div>

        </div>
      </section>

      {/* VALUES */}
      <section className="bg-white px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
              What matters to us
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Authentic. Personal. Generous.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <div className="rounded-3xl bg-[#f7f5ef] p-8">
              <h3 className="text-2xl font-semibold">
                Authentic
              </h3>

              <p className="mt-4 leading-7 text-neutral-600">
                We focus on traditional Sri Lankan flavours, ingredients and
                techniques.
              </p>
            </div>

            <div className="rounded-3xl bg-[#f7f5ef] p-8">
              <h3 className="text-2xl font-semibold">
                Personal
              </h3>

              <p className="mt-4 leading-7 text-neutral-600">
                Small groups and private experiences allow the cooking to feel
                relaxed and genuinely interactive.
              </p>
            </div>

            <div className="rounded-3xl bg-[#f7f5ef] p-8">
              <h3 className="text-2xl font-semibold">
                Generous
              </h3>

              <p className="mt-4 leading-7 text-neutral-600">
                Sri Lankan hospitality is at the heart of every experience.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-neutral-950 px-6 py-24 text-center text-white lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl">

          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            Come cook with us.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/60">
            Discover the flavours, techniques and stories behind Sri Lankan
            cooking.
          </p>

          <Link
            href="/book"
            className="mt-9 inline-flex rounded-full bg-amber-400 px-8 py-4 text-sm font-semibold text-black transition hover:bg-amber-300"
          >
            Book Your Experience
          </Link>

        </div>
      </section>

    </main>
  );
}