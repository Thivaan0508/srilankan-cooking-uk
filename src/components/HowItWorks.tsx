const steps = [
  {
    number: "01",
    title: "Choose your experience",
    description:
      "Pick the Sri Lankan cooking experience that suits you, from traditional curries to street food favourites.",
  },
  {
    number: "02",
    title: "Choose your date",
    description:
      "Tell us your preferred date, time, location and number of guests. We'll confirm the details with you.",
  },
  {
    number: "03",
    title: "Cook together",
    description:
      "We'll guide you through the ingredients, spices and techniques while you prepare the dishes yourself.",
  },
  {
    number: "04",
    title: "Eat & enjoy",
    description:
      "Sit down with your guests and enjoy the Sri Lankan meal you've created together.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          
          {/* Heading */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
              How it works
            </p>

            <h2 className="mt-4 max-w-lg text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
              You don't just watch. You cook.
            </h2>

            <p className="mt-6 max-w-md text-lg leading-8 text-neutral-600">
              Our experiences are designed to get you involved from the first
              ingredient to the final bite.
            </p>

            <a
              href="/book"
              className="mt-8 inline-flex rounded-full bg-neutral-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Book Your Experience
            </a>
          </div>

          {/* Steps */}
          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {steps.map((step) => (
              <div
                key={step.number}
                className="grid gap-4 py-8 sm:grid-cols-[80px_1fr]"
              >
                <span className="text-sm font-semibold text-amber-600">
                  {step.number}
                </span>

                <div>
                  <h3 className="text-xl font-semibold text-neutral-950">
                    {step.title}
                  </h3>

                  <p className="mt-2 max-w-xl leading-7 text-neutral-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
