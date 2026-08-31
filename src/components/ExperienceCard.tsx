type ExperienceCardProps = {
  number: string;
  title: string;
  description: string;
  price: string;
  image: string;
  href: string;
};

export default function ExperienceCard({
  number,
  title,
  description,
  price,
  image,
  href,
}: ExperienceCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-neutral-200 bg-white">
      <div className="relative h-72 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute left-5 top-5 rounded-full bg-black/70 px-4 py-2 text-xs font-medium uppercase tracking-widest text-white backdrop-blur-sm">
          {number}
        </div>
      </div>

      <div className="p-7">
        <h3 className="text-2xl font-semibold tracking-tight text-neutral-950">
          {title}
        </h3>

        <p className="mt-3 min-h-20 leading-7 text-neutral-600">
          {description}
        </p>

        <div className="mt-6 flex items-end justify-between gap-4 border-t border-neutral-200 pt-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500">
              Starting from
            </p>
            <p className="mt-1 text-xl font-semibold text-neutral-950">
              {price}
            </p>
          </div>

          <a
            href={href}
            className="rounded-full bg-neutral-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            Explore
          </a>
        </div>
      </div>
    </article>
  );
}
