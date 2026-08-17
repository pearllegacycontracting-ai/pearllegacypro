import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Same setup as /api/contact — requires RESEND_API_KEY and
// ESTIMATE_TO_EMAIL in the environment. See README.md.
//
// Note: photo uploads from the estimate form are NOT sent as email
// attachments by this route (the form currently only reads the file list
// client-side). If you need photo attachments emailed or stored, this route
// needs to be extended to accept multipart/form-data and either attach the
// files to the email (size limits apply) or upload them to storage (e.g. S3,
// Vercel Blob) and include links in the email instead.

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      fullName,
      phone,
      email,
      address,
      projectType,
      timeline,
      servicesNeeded,
      budget,
      description,
      contactMethod,
      consent,
      honeypot,
    } = body ?? {};

    if (honeypot) {
      return NextResponse.json({ ok: true });
    }

    if (!fullName || !phone || !email || !address || !description || !consent) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.ESTIMATE_TO_EMAIL;

    if (!apiKey || !toEmail) {
      console.error(
        "Estimate form: RESEND_API_KEY or ESTIMATE_TO_EMAIL is not configured."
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
      subject: `New free estimate request from ${fullName}`,
      text: [
        `Name: ${fullName}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Project address / city: ${address}`,
        `Project type: ${projectType ?? "Not specified"}`,
        `Timeline: ${timeline ?? "Not specified"}`,
        `Budget range: ${budget ?? "Not specified"}`,
        `Services needed: ${
          Array.isArray(servicesNeeded) && servicesNeeded.length
            ? servicesNeeded.join(", ")
            : "Not specified"
        }`,
        `Preferred contact method: ${contactMethod ?? "Not specified"}`,
        "",
        "Project description:",
        description,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend error (estimate form):", error);
      return NextResponse.json(
        { ok: false, error: "We couldn't send your request. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Estimate form error:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
