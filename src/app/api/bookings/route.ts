import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { sendBookingNotification } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      phone,
      guests,
      experience,
      date,
      time,
      postcode,
      city,
      dietary,
      allergies,
      message,
    } = body;

    if (
      !name ||
      !email ||
      !phone ||
      !guests ||
      !experience ||
      !date ||
      !time ||
      !postcode ||
      !city
    ) {
      return NextResponse.json(
        { message: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const client = await clientPromise;

    const database = client.db("srilankan-cooking");

    const bookings = database.collection("bookings");

    const booking = {
      name,
      email,
      phone,
      guests: Number(guests),
      experience,
      date,
      time,
      postcode,
      city,
      dietary: dietary || "",
      allergies: allergies || "",
      message: message || "",
      status: "pending",
      createdAt: new Date(),
    };

    const result = await bookings.insertOne(booking);
    try {
      await sendBookingNotification({
        name: booking.name,
        email: booking.email,
        phone: booking.phone,
        guests: booking.guests,
        experience: booking.experience,
        date: booking.date,
        time: booking.time,
        postcode: booking.postcode,
        city: booking.city,
        dietary: booking.dietary,
        allergies: booking.allergies,
        message: booking.message,
      });
    } catch (emailError) {
      console.error("Booking saved, but email notification failed:", emailError);
    }
    return NextResponse.json(
      {
        message: "Booking request submitted successfully.",
        bookingId: result.insertedId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking error:", error);

    return NextResponse.json(
      { message: "Something went wrong while submitting your booking." },
      { status: 500 }
    );
  }
}