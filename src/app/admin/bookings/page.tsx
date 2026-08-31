"use client";

import { useEffect, useState } from "react";
import AdminLogout from "@/components/AdminLogout";

type Booking = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  guests: number;
  experience: string;
  date: string;
  time: string;
  postcode: string;
  city: string;
  dietary: string;
  allergies: string;
  message: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
};

function getStatusClasses(status: Booking["status"]) {
  switch (status) {
    case "confirmed":
      return "bg-green-100 text-green-800";

    case "completed":
      return "bg-blue-100 text-blue-800";

    case "cancelled":
      return "bg-red-100 text-red-800";

    default:
      return "bg-amber-100 text-amber-800";
  }
}

function formatExperience(experience: string) {
  switch (experience) {
    case "curry":
      return "Sri Lankan Curry Experience";

    case "street-food":
      return "Sri Lankan Street Food";

    case "private-feast":
      return "Private Sri Lankan Feast";

    default:
      return experience;
  }
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  async function loadBookings() {
    try {
      const response = await fetch("/api/admin/bookings");

      if (!response.ok) {
        throw new Error("Failed to load bookings");
      }

      const data = await response.json();

      setBookings(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBookings();
  }, []);

  async function updateStatus(
    bookingId: string,
    status: Booking["status"]
  ) {
    setUpdating(bookingId);

    try {
      const response = await fetch(
        `/api/admin/bookings/${bookingId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update booking");
      }

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking._id === bookingId
            ? { ...booking, status }
            : booking
        )
      );
    } catch (error) {
      console.error(error);
      alert("Could not update the booking.");
    } finally {
      setUpdating(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f5ef] px-6 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
              Admin
            </p>

            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-neutral-950">
              Booking Requests
            </h1>

            <p className="mt-3 text-neutral-600">
              Manage your Sri Lankan cooking experience bookings.
            </p>
          </div>

          {/* Logout */}
          <AdminLogout />
        </div>

        {/* Stats */}
        {!loading && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* Total */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-neutral-500">
                Total
              </p>

              <p className="mt-2 text-3xl font-semibold">
                {bookings.length}
              </p>
            </div>

            {/* Pending */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-neutral-500">
                Pending
              </p>

              <p className="mt-2 text-3xl font-semibold text-amber-600">
                {
                  bookings.filter(
                    (booking) => booking.status === "pending"
                  ).length
                }
              </p>
            </div>

            {/* Confirmed */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-neutral-500">
                Confirmed
              </p>

              <p className="mt-2 text-3xl font-semibold text-green-600">
                {
                  bookings.filter(
                    (booking) => booking.status === "confirmed"
                  ).length
                }
              </p>
            </div>

            {/* Completed */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-neutral-500">
                Completed
              </p>

              <p className="mt-2 text-3xl font-semibold text-blue-600">
                {
                  bookings.filter(
                    (booking) => booking.status === "completed"
                  ).length
                }
              </p>
            </div>

          </div>
        )}

        {/* Bookings */}
        {loading ? (
          <div className="mt-10 rounded-2xl bg-white p-8 shadow-sm">
            <p className="text-neutral-600">
              Loading bookings...
            </p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-white p-8 shadow-sm">
            <p className="text-neutral-600">
              No bookings found.
            </p>
          </div>
        ) : (
          <div className="mt-10 space-y-5">

            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
              >

                {/* Customer */}
                <div className="flex flex-col justify-between gap-5 md:flex-row">

                  <div>
                    <h2 className="text-xl font-semibold text-neutral-950">
                      {booking.name}
                    </h2>

                    <p className="mt-1 text-sm text-neutral-500">
                      {booking.email}
                    </p>

                    <p className="mt-1 text-sm text-neutral-500">
                      {booking.phone}
                    </p>
                  </div>

                  {/* Status */}
                  <span
                    className={`h-fit w-fit rounded-full px-4 py-2 text-sm font-medium ${getStatusClasses(
                      booking.status
                    )}`}
                  >
                    {booking.status}
                  </span>

                </div>

                {/* Booking Details */}
                <div className="mt-6 grid gap-5 border-t border-neutral-200 pt-6 sm:grid-cols-2 lg:grid-cols-4">

                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">
                      Experience
                    </p>

                    <p className="mt-1 font-medium text-neutral-900">
                      {formatExperience(booking.experience)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">
                      Guests
                    </p>

                    <p className="mt-1 font-medium text-neutral-900">
                      {booking.guests}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">
                      Date
                    </p>

                    <p className="mt-1 font-medium text-neutral-900">
                      {booking.date}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">
                      Time
                    </p>

                    <p className="mt-1 font-medium text-neutral-900">
                      {booking.time}
                    </p>
                  </div>

                </div>

                {/* Location & Preferences */}
                <div className="mt-5 border-t border-neutral-200 pt-5">

                  <p className="text-sm text-neutral-600">
                    📍 {booking.city}, {booking.postcode}
                  </p>

                  {booking.dietary && (
                    <p className="mt-2 text-sm text-neutral-600">
                      Dietary: {booking.dietary}
                    </p>
                  )}

                  {booking.allergies && (
                    <p className="mt-2 text-sm text-neutral-600">
                      Allergies: {booking.allergies}
                    </p>
                  )}

                  {booking.message && (
                    <p className="mt-2 text-sm text-neutral-600">
                      Message: {booking.message}
                    </p>
                  )}

                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap gap-3 border-t border-neutral-200 pt-5">

                  {/* Pending */}
                  {booking.status === "pending" && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(
                            booking._id,
                            "confirmed"
                          )
                        }
                        disabled={updating === booking._id}
                        className="rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {updating === booking._id
                          ? "Updating..."
                          : "Confirm Booking"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(
                            booking._id,
                            "cancelled"
                          )
                        }
                        disabled={updating === booking._id}
                        className="rounded-full border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Cancel
                      </button>
                    </>
                  )}

                  {/* Confirmed */}
                  {booking.status === "confirmed" && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(
                            booking._id,
                            "completed"
                          )
                        }
                        disabled={updating === booking._id}
                        className="rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {updating === booking._id
                          ? "Updating..."
                          : "Mark Completed"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(
                            booking._id,
                            "cancelled"
                          )
                        }
                        disabled={updating === booking._id}
                        className="rounded-full border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Cancel
                      </button>
                    </>
                  )}

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </main>
  );
}