import Link from "next/link";

const menu = [
  "Sri Lankan Chicken Curry",
  "Parippu Dhal Curry",
  "Pol Sambol",
  "Seasonal Vegetable Curry",
  "Fragrant Basmati Rice",
  "Sri Lankan Dessert",
];

const included = [
  "3-hour private cooking experience",
  "Personalised Sri Lankan menu",
  "All cooking ingredients",
  "Hands-on preparation",
  "Private guidance throughout the experience",
  "Enjoy the complete feast together",
  "Recipe guide to take home",
];

const occasions = [
  "Birthdays",
  "Anniversaries",
  "Date nights",
  "Family gatherings",
  "Dinner parties",
  "Private celebrations",
];

export default function PrivateFeastExperiencePage() {
  return (
    <main className="bg-[#f7f5ef] text-neutral-950">

      {/* HERO */}
      <section className="bg-neutral-950 px-6 pb-20 pt-40 text-white lg:px-8 lg:pb-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
              Experience 03
            </p>

            <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">
              Private Sri Lankan Feast
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
              A private Sri Lankan cooking experience designed around your
              group, your occasion and the flavours you love.
            </p>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/60">
              <span>3 hours</span>
              <span>•</span>
              <span>Private experience</span>
              <span>•</span>
              <span>From £275</span>
            </div>

            <Link
              href="/book"
              className="mt-9 inline-flex rounded-full bg-amber-400 px-7 py-4 text-sm font-semibold text-black transition hover:bg-amber-300"
            >
              Plan Your Feast
            </Link>
          </div>

          <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-neutral-800">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1600&q=85"
              alt="Private Sri Lankan feast"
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
              The private experience
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              More than a cooking class.
              <br />
              Make it your feast.
            </h2>

            <div className="mt-7 space-y-5 text-lg leading-8 text-neutral-600">
              <p>
                The Private Sri Lankan Feast is our most flexible experience,
                created for people who want something more personal.
              </p>

              <p>
                Whether you're celebrating an occasion, hosting friends or
                simply looking for a memorable evening, we'll build the
                experience around your group.
              </p>

              <p>
                You'll cook together, learn about Sri Lankan flavours and
                finish with a generous meal that you've created yourselves.
              </p>
            </div>
          </div>

          {/* DETAILS */}
          <div className="h-fit rounded-3xl bg-white p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Experience details
            </p>

            <div className="mt-6 divide-y divide-neutral-200">

              <div className="py-4">
                <p className="text-sm text-neutral-500">
                  Duration
                </p>

                <p className="mt-1 font-semibold">
                  3 hours
                </p>
              </div>

              <div className="py-4">
                <p className="text-sm text-neutral-500">
                  Group size
                </p>

                <p className="mt-1 font-semibold">
                  Private group
                </p>
              </div>

              <div className="py-4">
                <p className="text-sm text-neutral-500">
                  Experience type
                </p>

                <p className="mt-1 font-semibold">
                  Fully private
                </p>
              </div>

              <div className="py-4">
                <p className="text-sm text-neutral-500">
                  Price
                </p>

                <p className="mt-1 text-2xl font-semibold">
                  From £275
                </p>
              </div>

            </div>

            <Link
              href="/book"
              className="mt-5 block rounded-full bg-neutral-950 px-6 py-4 text-center text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Request Your Feast
            </Link>
          </div>

        </div>
      </section>

      {/* OCCASIONS */}
      <section className="bg-white px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
              Perfect for
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Make an ordinary evening memorable.
            </h2>

            <p className="mt-5 text-lg leading-8 text-neutral-600">
              The Private Feast works especially well when you want food to be
              part of the occasion rather than simply something served at it.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {occasions.map((occasion, index) => (
              <div
                key={occasion}
                className="rounded-3xl bg-[#f7f5ef] p-7"
              >
                <span className="text-sm font-semibold text-amber-600">
                  0{index + 1}
                </span>

                <h3 className="mt-10 text-xl font-semibold">
                  {occasion}
                </h3>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* MENU */}
      <section className="px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
              Example menu
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              A table full of Sri Lankan flavour.
            </h2>

            <p className="mt-5 text-lg leading-8 text-neutral-600">
              Your final menu is discussed before the experience and can be
              adjusted according to your preferences, dietary requirements and
              group size.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {menu.map((item, index) => (
              <div
                key={item}
                className="rounded-3xl border border-neutral-200 bg-white p-7"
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
      <section className="bg-white px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
              What's included
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              We take care of the details.
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-8 text-neutral-600">
              You bring the people and the appetite. We'll take care of the
              cooking experience and ingredients.
            </p>
          </div>

          <div className="grid gap-4">
            {included.map((item) => (
              <div
                key={item}
                className="flex gap-4 rounded-2xl border border-neutral-200 bg-[#f7f5ef] p-5"
              >
                <span className="text-amber-600">
                  ✓
                </span>

                <span className="font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CUSTOM MENU */}
      <section className="px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-neutral-950 p-8 text-white sm:p-12 lg:p-16">

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
            Your menu
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Have something specific in mind?
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60">
            Tell us what you enjoy, what you don't eat and what you'd love to
            learn. We'll discuss the menu with you before confirming your
            experience.
          </p>

          <Link
            href="/book"
            className="mt-8 inline-flex rounded-full bg-white px-7 py-4 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
          >
            Discuss Your Menu
          </Link>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-amber-400 px-6 py-24 text-neutral-950 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-700">
            Your private Sri Lankan experience
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
            Bring your people.
            <br />
            We'll bring Sri Lanka.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-neutral-800/70">
            Tell us your preferred date, group size and what you'd like to
            experience. We'll take it from there.
          </p>

          <Link
            href="/book"
            className="mt-9 inline-flex rounded-full bg-neutral-950 px-8 py-4 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            Request a Private Feast
          </Link>

        </div>
      </section>

    </main>
  );
}