import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";
import { sendCustomerConfirmation } from "@/lib/email";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const { status } = body;

    const allowedStatuses = [
      "pending",
      "confirmed",
      "completed",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        { message: "Invalid booking status." },
        { status: 400 }
      );
    }

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid booking ID." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const database = client.db("srilankan-cooking");

    const bookings = database.collection("bookings");

    const booking = await bookings.findOne({
      _id: new ObjectId(id),
    });

    if (!booking) {
      return NextResponse.json(
        { message: "Booking not found." },
        { status: 404 }
      );
    }

    const result = await bookings.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          status,
          updatedAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { message: "Booking not found." },
        { status: 404 }
      );
    }

    if (status === "confirmed" && booking.status !== "confirmed") {
      try {
        await sendCustomerConfirmation({
          name: booking.name,
          email: booking.email,
          guests: booking.guests,
          experience: booking.experience,
          date: booking.date,
          time: booking.time,
          postcode: booking.postcode,
          city: booking.city,
        });
      } catch (emailError) {
        console.error(
          "Booking confirmed, but customer email failed:",
          emailError
        );
      }
    }

    return NextResponse.json({
      message: "Booking updated successfully.",
    });
  } catch (error) {
    console.error("Booking update error:", error);

    return NextResponse.json(
      { message: "Failed to update booking." },
      { status: 500 }
    );
  }
}