const testimonials = [
  {
    quote:
      "The best part was actually making everything ourselves. We learned so much and the food was incredible.",
    name: "Sarah M.",
    detail: "London",
  },
  {
    quote:
      "A completely different cooking experience from anything we've done before. The flavours were amazing.",
    name: "Daniel R.",
    detail: "Surrey",
  },
  {
    quote:
      "We booked it as a couple and absolutely loved it. It felt personal, relaxed and genuinely authentic.",
    name: "Emily & James",
    detail: "London",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
            Guest experiences
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
            Don't take our word for it.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-3xl border border-neutral-200 bg-[#f7f5ef] p-7"
            >
              <div className="text-amber-500">★★★★★</div>

              <blockquote className="mt-6 text-lg leading-8 text-neutral-800">
                "{testimonial.quote}"
              </blockquote>

              <div className="mt-8 border-t border-neutral-200 pt-5">
                <p className="font-semibold text-neutral-950">
                  {testimonial.name}
                </p>

                <p className="mt-1 text-sm text-neutral-500">
                  {testimonial.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}