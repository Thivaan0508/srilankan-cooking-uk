export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-neutral-950">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-amber-400">
            Authentic Sri Lankan Cooking Experiences
          </p>

          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-8xl">
            Bring the taste of Sri Lanka to your kitchen.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-white/75 sm:text-xl">
            Learn traditional Sri Lankan recipes, spices and cooking
            techniques through a private, hands-on experience in your own
            home.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="/book"
              className="rounded-full bg-amber-400 px-7 py-4 text-center font-semibold text-black transition hover:bg-amber-300"
            >
              Book Your Experience
            </a>

            <a
              href="/experiences"
              className="rounded-full border border-white/30 px-7 py-4 text-center font-semibold text-white transition hover:bg-white/10"
            >
              Explore Experiences
            </a>
          </div>
        </div>
      </div>

      {/* Bottom information */}
      <div className="absolute bottom-8 left-0 right-0 z-10">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-6 px-6 text-sm text-white/60 lg:px-8">
          <span>Private Classes</span>
          <span>•</span>
          <span>Couples & Families</span>
          <span>•</span>
          <span>Small Groups</span>
        </div>
      </div>
    </section>
  );
}
