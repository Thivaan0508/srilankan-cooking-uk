"use client";

import { FormEvent, useState } from "react";

export default function BookingPage() {
  const [submitted, setSubmitted] = useState(false);

async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  const data = Object.fromEntries(formData.entries());

  try {
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Booking submission failed");
    }

    setSubmitted(true);
  } catch (error) {
    console.error(error);
    alert("Something went wrong. Please try again.");
  }
}

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f5ef] px-6">
        <div className="max-w-xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
            Booking request received
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
            You're one step closer to Sri Lankan cooking.
          </h1>

          <p className="mt-6 text-lg leading-8 text-neutral-600">
            Thank you for your booking request. We'll review your preferred
            date, location and experience and contact you to confirm the
            details.
          </p>

          <a
            href="/"
            className="mt-8 inline-flex rounded-full bg-neutral-950 px-7 py-4 font-semibold text-white transition hover:bg-neutral-800"
          >
            Back to Home
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f5ef]">
      {/* Header */}
      <section className="bg-neutral-950 px-6 py-20 text-white lg:px-8">
        <div className="mx-auto max-w-4xl">
          <a
            href="/"
            className="text-sm text-white/60 transition hover:text-white"
          >
            ← Back to home
          </a>

          <p className="mt-12 text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
            Book your experience
          </p>

          <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">
            Let's plan your Sri Lankan cooking experience.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
            Tell us a little about your group and we'll help create the right
            cooking experience for you.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="px-6 py-16 lg:px-8 lg:py-24">
        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-4xl space-y-12"
        >
          {/* Personal details */}
          <div>
            <h2 className="text-2xl font-semibold text-neutral-950">
              Your details
            </h2>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-neutral-800"
                >
                  Full name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 outline-none transition focus:border-amber-500"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-neutral-800"
                >
                  Email address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 outline-none transition focus:border-amber-500"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="text-sm font-medium text-neutral-800"
                >
                  Phone number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 outline-none transition focus:border-amber-500"
                  placeholder="+44..."
                />
              </div>

              <div>
                <label
                  htmlFor="guests"
                  className="text-sm font-medium text-neutral-800"
                >
                  Number of guests
                </label>

                <select
                  id="guests"
                  name="guests"
                  required
                  className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 outline-none transition focus:border-amber-500"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select guests
                  </option>
                  <option value="2">2 people</option>
                  <option value="3">3 people</option>
                  <option value="4">4 people</option>
                  <option value="5">5 people</option>
                  <option value="6">6 people</option>
                  <option value="7">7+ people</option>
                </select>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-2xl font-semibold text-neutral-950">
              Your experience
            </h2>

            <div className="mt-6">
              <label
                htmlFor="experience"
                className="text-sm font-medium text-neutral-800"
              >
                Choose an experience
              </label>

              <select
                id="experience"
                name="experience"
                required
                defaultValue=""
                className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 outline-none transition focus:border-amber-500"
              >
                <option value="" disabled>
                  Select an experience
                </option>

                <option value="curry">
                  Sri Lankan Curry Experience — £180 / 2
                </option>

                <option value="street-food">
                  Sri Lankan Street Food — £195 / 2
                </option>

                <option value="private-feast">
                  Private Sri Lankan Feast — From £275
                </option>
              </select>
            </div>
          </div>

          {/* Date and location */}
          <div>
            <h2 className="text-2xl font-semibold text-neutral-950">
              Date & location
            </h2>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="date"
                  className="text-sm font-medium text-neutral-800"
                >
                  Preferred date
                </label>

                <input
                  id="date"
                  name="date"
                  type="date"
                  required
                  className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 outline-none transition focus:border-amber-500"
                />
              </div>

              <div>
                <label
                  htmlFor="time"
                  className="text-sm font-medium text-neutral-800"
                >
                  Preferred time
                </label>

                <input
                  id="time"
                  name="time"
                  type="time"
                  required
                  className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 outline-none transition focus:border-amber-500"
                />
              </div>

              <div>
                <label
                  htmlFor="postcode"
                  className="text-sm font-medium text-neutral-800"
                >
                  Postcode
                </label>

                <input
                  id="postcode"
                  name="postcode"
                  type="text"
                  required
                  className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 uppercase outline-none transition focus:border-amber-500"
                  placeholder="e.g. SW1A 1AA"
                />
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="text-sm font-medium text-neutral-800"
                >
                  Town / City
                </label>

                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 outline-none transition focus:border-amber-500"
                  placeholder="London"
                />
              </div>
            </div>
          </div>

          {/* Dietary */}
          <div>
            <h2 className="text-2xl font-semibold text-neutral-950">
              Food preferences
            </h2>

            <div className="mt-6 space-y-6">
              <div>
                <label
                  htmlFor="dietary"
                  className="text-sm font-medium text-neutral-800"
                >
                  Dietary requirements
                </label>

                <textarea
                  id="dietary"
                  name="dietary"
                  rows={4}
                  className="mt-2 w-full resize-none rounded-xl border border-neutral-300 bg-white px-4 py-3.5 outline-none transition focus:border-amber-500"
                  placeholder="Vegetarian, vegan, halal, etc."
                />
              </div>

              <div>
                <label
                  htmlFor="allergies"
                  className="text-sm font-medium text-neutral-800"
                >
                  Allergies
                </label>

                <textarea
                  id="allergies"
                  name="allergies"
                  rows={4}
                  className="mt-2 w-full resize-none rounded-xl border border-neutral-300 bg-white px-4 py-3.5 outline-none transition focus:border-amber-500"
                  placeholder="Please list any food allergies."
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-neutral-800"
                >
                  Anything else?
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="mt-2 w-full resize-none rounded-xl border border-neutral-300 bg-white px-4 py-3.5 outline-none transition focus:border-amber-500"
                  placeholder="Tell us about your occasion or any dishes you'd love to learn."
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="border-t border-neutral-200 pt-8">
            <p className="mb-5 text-sm leading-6 text-neutral-500">
              Submitting this form sends a booking request. Your experience is
              not confirmed until we contact you and confirm availability.
            </p>

            <button
              type="submit"
              className="w-full rounded-full bg-neutral-950 px-7 py-4 font-semibold text-white transition hover:bg-neutral-800 sm:w-auto"
            >
              Request My Booking
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}