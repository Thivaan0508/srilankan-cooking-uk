import ExperienceCard from "./ExperienceCard";

const experiences = [
  {
    number: "01",
    title: "Sri Lankan Curry Experience",
    description:
      "Learn how to build a traditional Sri Lankan curry, balance spices and create a complete meal from scratch.",
    price: "£180 / 2 people",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=85",
    href: "/experiences/curry",
  },
  {
    number: "02",
    title: "Sri Lankan Street Food",
    description:
      "Get hands-on with Sri Lankan favourites including kottu, roti, sambols and the bold flavours of Sri Lankan street food.",
    price: "£195 / 2 people",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=85",
    href: "/experiences/street-food",
  },
  {
    number: "03",
    title: "Private Sri Lankan Feast",
    description:
      "Create a personalised Sri Lankan menu for your group and turn your kitchen into a private dining experience.",
    price: "From £275",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
    href: "/experiences/private-feast",
  },
];

export default function Experiences() {
  return (
    <section className="bg-[#f7f5ef] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
            Choose your experience
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
            Cook something you'll actually remember.
          </h2>

          <p className="mt-5 text-lg leading-8 text-neutral-600">
            From traditional curries to Sri Lankan street food, choose an
            experience designed around cooking, learning and sharing.
          </p>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.number} {...experience} />
          ))}
        </div>
      </div>
    </section>
  );
}