const faqs = [
  {
    question: "Do I need cooking experience?",
    answer:
      "Not at all. The experiences are designed for beginners and food lovers alike. You'll be guided through each recipe step by step.",
  },
  {
    question: "How many people can join?",
    answer:
      "Our standard experiences are designed for couples and small groups. Larger private groups can be arranged by request.",
  },
  {
    question: "Are ingredients included?",
    answer:
      "Yes. Ingredients required for your selected cooking experience are included unless otherwise stated.",
  },
  {
    question: "Can you accommodate dietary requirements?",
    answer:
      "We can accommodate many dietary requirements. Please tell us about allergies or dietary restrictions when submitting your booking request.",
  },
  {
    question: "Do you offer private classes?",
    answer:
      "Yes. Private cooking experiences are available for couples, families, friends and small groups.",
  },
  {
    question: "Where do the cooking classes take place?",
    answer:
      "Our experiences are offered in the UK. The exact location and arrangements depend on the experience you select and will be confirmed before your booking.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-[#f7f5ef] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
            Frequently asked questions
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
            Before you book.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-neutral-600">
            Everything you need to know about your Sri Lankan cooking
            experience.
          </p>
        </div>

        <div className="mt-12 divide-y divide-neutral-200 border-y border-neutral-200">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-neutral-950">
                <span>{faq.question}</span>

                <span className="text-2xl font-light transition group-open:rotate-45">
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
  );
}