import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Basic honeypot + rate-limit-friendly server-side validation. This route
// expects RESEND_API_KEY and CONTACT_TO_EMAIL to be set in the environment.
// See README.md for setup instructions.

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, subject, message, honeypot } = body ?? {};

    // Honeypot field: real users never fill this in; bots often do.
    if (honeypot) {
      return NextResponse.json({ ok: true });
    }

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;

    if (!apiKey || !toEmail) {
      console.error(
        "Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not configured."
      );
      return NextResponse.json(
        {
          ok: false,
          error:
            "This form isn't fully configured yet. Please call or email us directly.",
        },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: "Pearl Legacy Website <onboarding@resend.dev>",
      to: toEmail,
      replyTo: email,
      subject: `New contact form message${subject ? `: ${subject}` : ""}`,
      text: [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        subject ? `Subject: ${subject}` : null,
        "",
        "Message:",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      console.error("Resend error (contact form):", error);
      return NextResponse.json(
        { ok: false, error: "We couldn't send your message. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
