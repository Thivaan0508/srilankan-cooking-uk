const menus = [
  {
    title: "Curry Experience",
    description:
      "A traditional Sri Lankan spread built around aromatic spices, coconut and comforting curry flavours.",
    dishes: [
      "Sri Lankan chicken curry",
      "Parippu dhal",
      "Coconut sambol",
      "Steamed rice",
    ],
  },
  {
    title: "Street Food Experience",
    description:
      "Bold Sri Lankan street-food favourites with plenty of texture, spice and flavour.",
    dishes: [
      "Chicken kottu",
      "Sri Lankan roti",
      "Pol sambol",
      "Spicy onion sambol",
    ],
  },
  {
    title: "Private Feast",
    description:
      "A personalised Sri Lankan menu created around your group, occasion and preferences.",
    dishes: [
      "Sri Lankan curry",
      "Seasonal vegetable curry",
      "Fresh sambols",
      "Fragrant rice",
      "Sri Lankan dessert",
    ],
  },
];

export default function MenusPage() {
  return (
    <main className="bg-[#f7f5ef] text-neutral-950">

      {/* HERO */}
      <section className="bg-neutral-950 px-6 pb-20 pt-40 text-white lg:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            Our menus
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            The flavours of Sri Lanka, prepared together.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            Explore the dishes you could discover during your Sri Lankan
            cooking experience.
          </p>
        </div>
      </section>

      {/* MENUS */}
      <section className="px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-7 lg:grid-cols-3">
            {menus.map((menu, index) => (
              <article
                key={menu.title}
                className="rounded-3xl border border-neutral-200 bg-white p-8"
              >
                <span className="text-sm font-semibold text-amber-600">
                  0{index + 1}
                </span>

                <h2 className="mt-6 text-3xl font-semibold tracking-tight">
                  {menu.title}
                </h2>

                <p className="mt-4 leading-7 text-neutral-600">
                  {menu.description}
                </p>

                <div className="mt-8 border-t border-neutral-200 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                    Example dishes
                  </p>

                  <ul className="mt-5 space-y-4">
                    {menu.dishes.map((dish) => (
                      <li
                        key={dish}
                        className="flex gap-3 text-neutral-700"
                      >
                        <span className="text-amber-600">✓</span>
                        {dish}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NOTE */}
      <section className="bg-white px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-lg leading-8 text-neutral-600">
            Menus are examples and may change based on seasonal ingredients,
            dietary requirements and your chosen experience.
          </p>
        </div>
      </section>

    </main>
  );
}