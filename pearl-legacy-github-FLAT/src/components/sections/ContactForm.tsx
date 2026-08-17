"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      subject: data.get("subject"),
      message: data.get("message"),
      honeypot: data.get("company"), // hidden field; real users leave it blank
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (!res.ok || !result.ok) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="border border-gold/40 bg-charcoal/40 p-10 text-center">
        <p className="eyebrow text-gold mb-3">Message Sent</p>
        <h3 className="text-2xl font-display text-clean-white mb-3">
          Thank You for Reaching Out
        </h3>
        <p className="text-soft-gray/80 leading-relaxed">
          We&rsquo;ve received your message and will be in touch within one
          business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Honeypot field — hidden from real users via CSS, invisible to screen readers via aria-hidden and tabIndex, but bots often fill it in */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Field label="Full Name" name="name" required />
        <Field label="Phone Number" name="phone" type="tel" required />
      </div>
      <Field label="Email Address" name="email" type="email" required />
      <Field label="Subject" name="subject" />
      <TextAreaField label="Your Message" name="message" required />

      {status === "error" && (
        <p className="text-sm text-red-400" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center px-8 py-4 bg-gold text-matte-black text-sm font-semibold tracking-wide hover:bg-gold-light hover:-translate-y-0.5 transition-all duration-300 ease-elegant disabled:opacity-60 disabled:hover:-translate-y-0 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-xs tracking-wide uppercase text-soft-gray/70 mb-2">
        {label}
        {required ? " *" : ""}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-transparent border border-clean-white/20 px-4 py-3 text-clean-white placeholder:text-soft-gray/40 focus:border-gold transition-colors duration-300"
      />
    </label>
  );
}

function TextAreaField({
  label,
  name,
  required = false,
}: {
  label: string;
  name: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-xs tracking-wide uppercase text-soft-gray/70 mb-2">
        {label}
        {required ? " *" : ""}
      </span>
      <textarea
        name={name}
        required={required}
        rows={5}
        className="w-full bg-transparent border border-clean-white/20 px-4 py-3 text-clean-white placeholder:text-soft-gray/40 focus:border-gold transition-colors duration-300 resize-none"
      />
    </label>
  );
}
