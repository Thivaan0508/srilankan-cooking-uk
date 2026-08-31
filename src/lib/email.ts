import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendBookingNotification(booking: {
  name: string;
  email: string;
  phone: string;
  guests: number;
  experience: string;
  date: string;
  time: string;
  postcode: string;
  city: string;
  dietary?: string;
  allergies?: string;
  message?: string;
}) {
  const adminEmail = process.env.ADMIN_EMAIL;

  if (!adminEmail) {
    throw new Error("ADMIN_EMAIL is not configured.");
  }

  const { error } = await resend.emails.send({
    from: "Sri Lankan Cooking <onboarding@resend.dev>",
    to: adminEmail,
    subject: `New Cooking Class Booking — ${booking.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
        <h1>New Cooking Class Booking</h1>

        <p>A new booking request has been received.</p>

        <hr />

        <h2>Customer</h2>

        <p><strong>Name:</strong> ${booking.name}</p>
        <p><strong>Email:</strong> ${booking.email}</p>
        <p><strong>Phone:</strong> ${booking.phone}</p>

        <h2>Booking</h2>

        <p><strong>Experience:</strong> ${booking.experience}</p>
        <p><strong>Guests:</strong> ${booking.guests}</p>
        <p><strong>Date:</strong> ${booking.date}</p>
        <p><strong>Time:</strong> ${booking.time}</p>

        <h2>Location</h2>

        <p>${booking.city}, ${booking.postcode}</p>

        ${
          booking.dietary
            ? `<p><strong>Dietary requirements:</strong> ${booking.dietary}</p>`
            : ""
        }

        ${
          booking.allergies
            ? `<p><strong>Allergies:</strong> ${booking.allergies}</p>`
            : ""
        }

        ${
          booking.message
            ? `<p><strong>Message:</strong> ${booking.message}</p>`
            : ""
        }

        <hr />

        <p>
          <a href="http://localhost:3000/admin/bookings">
            Open Admin Dashboard
          </a>
        </p>
      </div>
    `,
  });

if (error) {
  console.error("RESEND ERROR:", JSON.stringify(error, null, 2));

  throw new Error(
    `Resend failed: ${error.message || "Unknown email error"}`
  );
}
}

export async function sendCustomerConfirmation(
  booking: {
    name: string;
    email: string;
    guests: number;
    experience: string;
    date: string;
    time: string;
    postcode: string;
    city: string;
  }
) {
  const { error } = await resend.emails.send({
    from: "Sri Lankan Cooking <onboarding@resend.dev>",
    to: booking.email,
    subject: "Your Sri Lankan Cooking Experience is Confirmed",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; color: #222;">
        
        <h1>Your booking is confirmed!</h1>

        <p>Hi ${booking.name},</p>

        <p>
          Thank you for booking a Sri Lankan cooking experience with us.
          We're looking forward to cooking with you.
        </p>

        <hr />

        <h2>Booking Details</h2>

        <p>
          <strong>Experience:</strong>
          ${booking.experience}
        </p>

        <p>
          <strong>Date:</strong>
          ${booking.date}
        </p>

        <p>
          <strong>Time:</strong>
          ${booking.time}
        </p>

        <p>
          <strong>Guests:</strong>
          ${booking.guests}
        </p>

        <p>
          <strong>Location:</strong>
          ${booking.city}, ${booking.postcode}
        </p>

        <hr />

        <p>
          If you have any questions or need to make changes to your booking,
          please reply to this email.
        </p>

        <p>
          See you soon! 🇱🇰
        </p>

      </div>
    `,
  });

  if (error) {
    console.error("Customer confirmation email error:", error);
    throw new Error(
      `Customer email failed: ${error.message || "Unknown error"}`
    );
  }
}