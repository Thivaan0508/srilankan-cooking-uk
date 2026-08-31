import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black px-6 py-12 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          <div className="lg:col-span-2">
            <Link
              href="/"
              className="text-2xl font-semibold tracking-wide"
            >
              CEYLON<span className="text-amber-400">.</span>
            </Link>

            <p className="mt-4 max-w-md leading-7 text-white/50">
              Authentic Sri Lankan cooking experiences in the UK. Learn,
              cook, share and discover the flavours of Sri Lanka.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/40">
              Explore
            </p>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
              <Link href="/experiences">Experiences</Link>
              <Link href="/menus">Menus</Link>
              <Link href="/about">About</Link>
              <Link href="/faq">FAQ</Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/40">
              Book
            </p>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
              <Link href="/book">Book a Class</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-white/10 pt-7 text-sm text-white/40">
          © {new Date().getFullYear()} Ceylon. All rights reserved.
        </div>
      </div>
    </footer>
  );
}