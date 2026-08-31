const faqs = [
  {
    question: "Do I need cooking experience?",
    answer:
      "No. Our experiences are designed to be hands-on and accessible whether you're completely new to Sri Lankan cooking or already enjoy cooking.",
  },
  {
    question: "How many people can attend?",
    answer:
      "Our standard experiences are designed for couples and small groups. Larger private groups can be discussed when you make your booking request.",
  },
  {
    question: "Are ingredients included?",
    answer:
      "Yes. Ingredients required for the selected experience are included unless otherwise stated.",
  },
  {
    question: "Can you accommodate dietary requirements?",
    answer:
      "Yes, where possible. Please provide your dietary requirements and allergies in the booking form so we can discuss suitable options with you.",
  },
  {
    question: "Where do the experiences take place?",
    answer:
      "Our experiences are offered in the UK. The exact arrangements depend on the experience and booking location.",
  },
  {
    question: "How long does a cooking experience last?",
    answer:
      "Our standard experiences are approximately 2.5 hours, while the Private Sri Lankan Feast is approximately 3 hours.",
  },
  {
    question: "Can I book a private experience?",
    answer:
      "Yes. Our Private Sri Lankan Feast is designed specifically for private groups and special occasions.",
  },
  {
    question: "How do I book?",
    answer:
      "Choose your preferred experience, complete the booking request form and provide your preferred date and time. We'll review the request and contact you to confirm the details.",
  },
];

export default function FAQPage() {
  return (
    <main className="bg-[#f7f5ef] text-neutral-950">

      {/* HERO */}
      <section className="bg-neutral-950 px-6 pb-20 pt-40 text-white lg:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            Frequently asked questions
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Before you book.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            A few things you might want to know before joining us in the
            kitchen.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-4xl">

          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group py-7"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-8 text-lg font-semibold">
                  <span>{faq.question}</span>

                  <span className="shrink-0 text-2xl font-light transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 max-w-3xl leading-7 text-neutral-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}