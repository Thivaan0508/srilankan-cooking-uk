import Link from "next/link";

const experiences = [
  {
    number: "01",
    title: "Sri Lankan Curry Experience",
    tagline: "Learn the foundations of Sri Lankan curry.",
    description:
      "A hands-on introduction to the spices, ingredients and techniques that create the depth of flavour Sri Lankan cooking is known for.",
    price: "£180 / 2 people",
    duration: "2.5 hours",
    includes: [
      "Private cooking experience",
      "All ingredients",
      "Cook 3–4 dishes",
      "Hands-on guidance",
      "Enjoy the meal together",
      "Recipe guide to take home",
    ],
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1600&q=85",
  },
  {
    number: "02",
    title: "Sri Lankan Street Food",
    tagline: "Bold flavours. Hands-on cooking.",
    description:
      "Explore some of Sri Lanka's most loved street-food flavours, from kottu and roti to sambols and spicy accompaniments.",
    price: "£195 / 2 people",
    duration: "2.5 hours",
    includes: [
      "Private cooking experience",
      "All ingredients",
      "Kottu preparation",
      "Sri Lankan roti",
      "Fresh sambols",
      "Recipe guide to take home",
    ],
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1600&q=85",
  },
  {
    number: "03",
    title: "Private Sri Lankan Feast",
    tagline: "Your menu. Your people. Your experience.",
    description:
      "A premium private experience where we create a Sri Lankan menu around your group, preferences and occasion.",
    price: "From £275",
    duration: "3 hours",
    includes: [
      "Private experience",
      "Personalised menu",
      "All ingredients",
      "Multiple Sri Lankan dishes",
      "Hands-on cooking",
      "Recipe guide to take home",
    ],
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1600&q=85",
  },
];

export default function ExperiencesPage() {
  return (
    <main className="bg-[#f7f5ef] text-neutral-950">

      {/* HEADER */}
      <section className="bg-neutral-950 px-6 pb-20 pt-40 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            Cooking experiences
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Choose how you want to experience Sri Lankan food.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            Every experience is hands-on, personal and designed to help you
            understand the flavours behind Sri Lankan cooking.
          </p>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-10">

          {experiences.map((experience) => (
            <article
              key={experience.number}
              className="overflow-hidden rounded-[2rem] border border-neutral-200 bg-white"
            >
              <div className="grid lg:grid-cols-2">

                {/* IMAGE */}
                <div className="min-h-[400px] bg-neutral-300">
                  <img
                    src={experience.image}
                    alt={experience.title}
                    className="h-full min-h-[400px] w-full object-cover"
                  />
                </div>

                {/* CONTENT */}
                <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-amber-600">
                      {experience.number}
                    </span>

                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      {experience.duration}
                    </span>
                  </div>

                  <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
                    {experience.title}
                  </h2>

                  <p className="mt-3 text-lg font-medium text-neutral-700">
                    {experience.tagline}
                  </p>

                  <p className="mt-5 leading-7 text-neutral-600">
                    {experience.description}
                  </p>

                  <div className="mt-7">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Your experience includes
                    </p>

                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {experience.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-neutral-700"
                        >
                          <span className="mt-1 text-amber-600">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9 flex flex-col gap-5 border-t border-neutral-200 pt-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-neutral-400">
                        Price
                      </p>

                      <p className="mt-1 text-2xl font-semibold">
                        {experience.price}
                      </p>
                    </div>

                    <Link
                      href="/book"
                      className="rounded-full bg-neutral-950 px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-neutral-800"
                    >
                      Book This Experience
                    </Link>
                  </div>

                </div>
              </div>
            </article>
          ))}

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-white px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
            Not sure what to choose?
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Tell us what you're looking for.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-neutral-600">
            Tell us about your group, occasion and food preferences and we'll
            help you choose the right experience.
          </p>

          <Link
            href="/book"
            className="mt-8 inline-flex rounded-full bg-neutral-950 px-7 py-4 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            Request a Booking
          </Link>
        </div>
      </section>

    </main>
  );
}