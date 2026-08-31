import Link from "next/link";

const menu = [
  "Sri Lankan chicken curry",
  "Coconut sambol",
  "Sri Lankan dhal curry",
  "Steamed rice",
];

const included = [
  "2.5-hour private cooking experience",
  "All cooking ingredients",
  "Step-by-step guidance",
  "Hands-on preparation of every dish",
  "Enjoy the meal you've prepared",
  "Recipe guide to take home",
];

export default function CurryExperiencePage() {
  return (
    <main className="bg-[#f7f5ef] text-neutral-950">

      {/* HERO */}
      <section className="bg-neutral-950 px-6 pb-20 pt-40 text-white lg:px-8 lg:pb-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
              Experience 01
            </p>

            <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">
              Sri Lankan Curry Experience
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
              Learn how to build the layers of flavour behind an authentic
              Sri Lankan curry and create a complete meal from scratch.
            </p>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/60">
              <span>2.5 hours</span>
              <span>•</span>
              <span>Private experience</span>
              <span>•</span>
              <span>2 people</span>
            </div>
          </div>

          <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-neutral-800">
            <img
              src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1600&q=85"
              alt="Sri Lankan curry cooking experience"
              className="h-full w-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.2fr_0.8fr]">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
              About the experience
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Learn the flavours, not just the recipe.
            </h2>

            <div className="mt-7 space-y-5 text-lg leading-8 text-neutral-600">
              <p>
                Sri Lankan curry isn't about simply adding curry powder to a
                pot. The flavour comes from how spices are toasted, tempered
                and layered with fresh ingredients.
              </p>

              <p>
                During this hands-on experience, you'll work through each
                stage yourself and learn why each ingredient matters.
              </p>

              <p>
                By the end, you'll sit down and enjoy the meal you've cooked
                together.
              </p>
            </div>
          </div>

          {/* QUICK DETAILS */}
          <div className="h-fit rounded-3xl bg-white p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Experience details
            </p>

            <div className="mt-6 divide-y divide-neutral-200">
              <div className="py-4">
                <p className="text-sm text-neutral-500">Duration</p>
                <p className="mt-1 font-semibold">2.5 hours</p>
              </div>

              <div className="py-4">
                <p className="text-sm text-neutral-500">Group size</p>
                <p className="mt-1 font-semibold">2 people</p>
              </div>

              <div className="py-4">
                <p className="text-sm text-neutral-500">Experience type</p>
                <p className="mt-1 font-semibold">Private</p>
              </div>

              <div className="py-4">
                <p className="text-sm text-neutral-500">Price</p>
                <p className="mt-1 text-2xl font-semibold">
                  £180
                </p>
              </div>
            </div>

            <Link
              href="/book"
              className="mt-5 block rounded-full bg-neutral-950 px-6 py-4 text-center text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Book This Experience
            </Link>
          </div>

        </div>
      </section>

      {/* MENU */}
      <section className="bg-white px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
              What you'll cook
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Your Sri Lankan menu.
            </h2>

            <p className="mt-5 text-lg leading-8 text-neutral-600">
              The menu below is an example and can be adjusted based on
              dietary requirements and ingredient availability.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {menu.map((item, index) => (
              <div
                key={item}
                className="rounded-3xl bg-[#f7f5ef] p-7"
              >
                <span className="text-sm font-semibold text-amber-600">
                  0{index + 1}
                </span>

                <h3 className="mt-10 text-xl font-semibold">
                  {item}
                </h3>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* INCLUDED */}
      <section className="px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
              Included
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Everything you need.
            </h2>
          </div>

          <div className="grid gap-4">
            {included.map((item) => (
              <div
                key={item}
                className="flex gap-4 rounded-2xl border border-neutral-200 bg-white p-5"
              >
                <span className="text-amber-600">✓</span>

                <span className="font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="bg-neutral-950 px-6 py-24 text-center text-white lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl">

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
            Ready to cook?
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
            Let's make curry.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/60">
            Choose your preferred date and tell us a little about your group.
            We'll confirm the details with you.
          </p>

          <Link
            href="/book"
            className="mt-9 inline-flex rounded-full bg-amber-400 px-8 py-4 text-sm font-semibold text-black transition hover:bg-amber-300"
          >
            Request a Booking
          </Link>

        </div>
      </section>

    </main>
  );
}