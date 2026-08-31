"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { name: "Home", href: "/" },
  { name: "Experiences", href: "/experiences" },
  { name: "Menus", href: "/menus" },
  { name: "About", href: "/about" },
  { name: "FAQ", href: "/faq" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">

        {/* LOGO */}
        <Link
          href="/"
          className="text-xl font-semibold tracking-wide text-white"
          onClick={() => setMenuOpen(false)}
        >
          CEYLON<span className="text-amber-400">.</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/90 transition hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* DESKTOP BOOK BUTTON */}
        <Link
          href="/book"
          className="hidden rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-amber-300 md:block"
        >
          Book a Class
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-sm md:hidden"
        >
          <span className="text-2xl leading-none">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="px-6 md:hidden">
          <div className="rounded-3xl border border-white/10 bg-neutral-950/95 p-5 shadow-2xl backdrop-blur-xl">

            <div className="flex flex-col">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-white/10 py-4 text-base text-white/85 transition hover:text-amber-400"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <Link
              href="/book"
              onClick={() => setMenuOpen(false)}
              className="mt-5 block rounded-full bg-amber-400 px-5 py-4 text-center text-sm font-semibold text-black transition hover:bg-amber-300"
            >
              Book a Class
            </Link>

          </div>
        </div>
      )}
    </header>
  );
}