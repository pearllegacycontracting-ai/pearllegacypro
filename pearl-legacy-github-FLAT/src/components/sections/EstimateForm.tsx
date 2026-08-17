"use client";

import { useState, FormEvent } from "react";

const projectTypes = [
  "Full Home Renovation",
  "Kitchen Renovation",
  "Bathroom Renovation",
  "Basement Renovation",
  "Home Addition",
  "Garden Suite / ADU",
  "Deck / Fence",
  "Finish Carpentry",
  "Repairs / Restoration",
  "Other",
];

const budgetRanges = [
  "Under $10,000",
  "$10,000–$25,000",
  "$25,000–$50,000",
  "$50,000–$100,000",
  "$100,000+",
];

const timelines = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Just exploring",
];

const servicesOptions = [
  "General Contracting",
  "Home Renovations",
  "Kitchen Renovations",
  "Bathroom Renovations",
  "Basement Renovations",
  "Home Additions",
  "Garden Suites & ADUs",
  "Finish Carpentry",
  "Decks & Fences",
  "Restoration & Repairs",
];

type Status = "idle" | "loading" | "success" | "error";

export default function EstimateForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  function toggleService(service: string) {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      fullName: data.get("fullName"),
      phone: data.get("phone"),
      email: data.get("email"),
      address: data.get("address"),
      projectType: data.get("projectType"),
      timeline: data.get("timeline"),
      servicesNeeded: selectedServices,
      budget: data.get("budget"),
      description: data.get("description"),
      contactMethod: data.get("contactMethod"),
      consent: data.get("consent") === "on",
      honeypot: data.get("company"),
    };

    try {
      const res = await fetch("/api/estimate", {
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
      setSelectedServices([]);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="border border-gold/40 bg-pearl-white p-10 md:p-14 text-center max-w-2xl mx-auto">
        <p className="eyebrow text-gold-dark mb-3">Request Received</p>
        <h3 className="text-3xl font-display mb-4">
          Thank You for Reaching Out
        </h3>
        <p className="text-charcoal/75 leading-relaxed max-w-lg mx-auto">
          We&rsquo;ve received your project details and will follow up within
          one business day to discuss the next step. No pressure, no
          obligation, just a conversation about your home.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-clean-white border border-charcoal/10 p-8 md:p-12 space-y-10"
    >
      {/* Honeypot field — hidden from real users, catches basic bots */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <FormSection title="Your Information">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Field label="Full Name" name="fullName" required />
          <Field label="Phone Number" name="phone" type="tel" required />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
          <Field label="Email Address" name="email" type="email" required />
          <Field label="Project Address or City" name="address" required />
        </div>
      </FormSection>

      <FormSection title="Your Project">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <SelectField
            label="Project Type"
            name="projectType"
            options={projectTypes}
            required
          />
          <SelectField label="Timeline" name="timeline" options={timelines} required />
        </div>

        <div className="mt-6">
          <span className="block text-xs tracking-wide uppercase text-charcoal/60 mb-3">
            Services Needed
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {servicesOptions.map((service) => (
              <label
                key={service}
                className="flex items-center gap-3 text-sm text-charcoal/80 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedServices.includes(service)}
                  onChange={() => toggleService(service)}
                  className="h-4 w-4 accent-[#C8A96B]"
                />
                {service}
              </label>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <SelectField label="Budget Range" name="budget" options={budgetRanges} required />
        </div>

        <div className="mt-6">
          <TextAreaField
            label="Tell Us About Your Project"
            name="description"
            required
          />
        </div>

        <div className="mt-6">
          <span className="block text-xs tracking-wide uppercase text-charcoal/60 mb-2">
            Upload Photos (Optional)
          </span>
          <input
            type="file"
            name="photos"
            multiple
            accept="image/*"
            className="w-full text-sm text-charcoal/70 border border-charcoal/15 px-4 py-3 file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-gold file:text-matte-black file:text-sm file:font-semibold"
          />
          <p className="mt-2 text-xs text-charcoal/50">
            Photos aren&rsquo;t attached to this form yet &mdash; we&rsquo;ll
            follow up to request them directly if needed.
          </p>
        </div>
      </FormSection>

      <FormSection title="Preferred Contact">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <SelectField
            label="Preferred Contact Method"
            name="contactMethod"
            options={["Phone", "Email", "Text Message"]}
            required
          />
        </div>
        <label className="flex items-start gap-3 mt-6 text-sm text-charcoal/75">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-1 h-4 w-4 accent-[#C8A96B]"
          />
          <span>
            I consent to be contacted by Pearl Legacy regarding my project
            request, as described in the{" "}
            <a href="/privacy-policy" className="text-gold-dark hover:text-gold underline">
              Privacy Policy
            </a>
            . *
          </span>
        </label>
      </FormSection>

      {status === "error" && (
        <p className="text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-4 bg-gold text-matte-black text-sm font-semibold tracking-wide hover:bg-gold-light hover:-translate-y-0.5 transition-all duration-300 ease-elegant disabled:opacity-60 disabled:hover:-translate-y-0 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Submitting…" : "Submit My Free Estimate Request"}
      </button>
    </form>
  );
}

function FormSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <span className="gold-rule" />
        <span className="eyebrow text-gold-dark">{title}</span>
      </div>
      {children}
    </div>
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
      <span className="block text-xs tracking-wide uppercase text-charcoal/60 mb-2">
        {label}
        {required ? " *" : ""}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-transparent border border-charcoal/20 px-4 py-3 text-matte-black placeholder:text-charcoal/30 focus:border-gold transition-colors duration-300"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  required = false,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-xs tracking-wide uppercase text-charcoal/60 mb-2">
        {label}
        {required ? " *" : ""}
      </span>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="w-full bg-transparent border border-charcoal/20 px-4 py-3 text-matte-black focus:border-gold transition-colors duration-300"
      >
        <option value="" disabled>
          Select an option
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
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
      <span className="block text-xs tracking-wide uppercase text-charcoal/60 mb-2">
        {label}
        {required ? " *" : ""}
      </span>
      <textarea
        name={name}
        required={required}
        rows={5}
        placeholder="Tell us about your space, your goals, and anything else that would help us understand your project."
        className="w-full bg-transparent border border-charcoal/20 px-4 py-3 text-matte-black placeholder:text-charcoal/30 focus:border-gold transition-colors duration-300 resize-none"
      />
    </label>
  );
}
