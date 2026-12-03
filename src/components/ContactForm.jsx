"use client";

import { useState } from "react";
import { SITE_INFO } from "@/data/site";

export default function ContactForm() {
  const [mailtoHref, setMailtoHref] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    for (const field of event.currentTarget.elements) {
      if (field.required && !field.value.trim()) {
        field.setCustomValidity("Please enter a value.");
        field.reportValidity();
        return;
      }
    }
    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") || "").trim();
    const lastName = String(formData.get("lastName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const country = String(formData.get("country") || "").trim();
    const district = String(formData.get("district") || "").trim();
    const clubName = String(formData.get("clubName") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const bodyLines = [
      `Name: ${firstName} ${lastName}`.trim(),
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      country ? `Country: ${country}` : null,
      district ? `Rotary District: ${district}` : null,
      clubName ? `Club Name: ${clubName}` : null,
      "",
      "Message:",
      message,
    ].filter((line) => line !== null);

    const url = `mailto:${SITE_INFO.secretariat.primaryEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    setMailtoHref(url);
    window.location.href = url;
  };

  return (
    <div id="contact-form" className="min-w-0 rounded-3xl border border-rotary-border/70 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="mb-6 flex items-start justify-between gap-4 border-b border-rotary-border/50 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-rotary-navy sm:text-3xl">
            Send Us a Message
          </h2>
          <p className="mt-1.5 text-sm text-rotary-muted">
            Prepare your message below to open a pre-filled email to{" "}
            <a
              href={`mailto:${SITE_INFO.secretariat.primaryEmail}`}
              className="font-semibold text-rotary-blue underline underline-offset-2 hover:text-rotary-navy"
            >
              {SITE_INFO.secretariat.primaryEmail}
            </a>
            .
          </p>
        </div>
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rotary-gold-soft text-rotary-navy"
        >
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </div>
      </div>

      <form onSubmit={handleSubmit} onInput={(event) => event.target.setCustomValidity?.("")} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="firstName"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rotary-navy"
            >
              First Name <span className="text-red-700" aria-hidden="true">*</span>
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
              autoComplete="given-name"
              placeholder="First name"
              className="min-h-12 w-full rounded-xl border border-rotary-border bg-rotary-surface/60 px-4 py-2.5 text-base text-rotary-navy placeholder:text-slate-500 focus:border-rotary-blue focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rotary-navy"
            >
              Last Name <span className="text-red-700" aria-hidden="true">*</span>
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
              autoComplete="family-name"
              placeholder="Last name"
              className="min-h-12 w-full rounded-xl border border-rotary-border bg-rotary-surface/60 px-4 py-2.5 text-base text-rotary-navy placeholder:text-slate-500 focus:border-rotary-blue focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rotary-navy"
            >
              Email Address <span className="text-red-700" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="name@domain.com"
              className="min-h-12 w-full rounded-xl border border-rotary-border bg-rotary-surface/60 px-4 py-2.5 text-base text-rotary-navy placeholder:text-slate-500 focus:border-rotary-blue focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rotary-navy"
            >
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="+92 300 0000000"
              className="min-h-12 w-full rounded-xl border border-rotary-border bg-rotary-surface/60 px-4 py-2.5 text-base text-rotary-navy placeholder:text-slate-500 focus:border-rotary-blue focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="country"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rotary-navy"
            >
              Country
            </label>
            <input
              id="country"
              name="country"
              type="text"
              autoComplete="country-name"
              placeholder="Pakistan"
              className="min-h-12 w-full rounded-xl border border-rotary-border bg-rotary-surface/60 px-4 py-2.5 text-base text-rotary-navy placeholder:text-slate-500 focus:border-rotary-blue focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="district"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rotary-navy"
            >
              Rotary District
            </label>
            <input
              id="district"
              name="district"
              type="text"
              placeholder="District 3271"
              className="min-h-12 w-full rounded-xl border border-rotary-border bg-rotary-surface/60 px-4 py-2.5 text-base text-rotary-navy placeholder:text-slate-500 focus:border-rotary-blue focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="clubName"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rotary-navy"
            >
              Club Name
            </label>
            <input
              id="clubName"
              name="clubName"
              type="text"
              autoComplete="organization"
              placeholder="Club Name"
              className="min-h-12 w-full rounded-xl border border-rotary-border bg-rotary-surface/60 px-4 py-2.5 text-base text-rotary-navy placeholder:text-slate-500 focus:border-rotary-blue focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="subject"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rotary-navy"
            >
              Subject <span className="text-red-700" aria-hidden="true">*</span>
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              placeholder="Membership, partnership, or visit inquiry"
              className="min-h-12 w-full rounded-xl border border-rotary-border bg-rotary-surface/60 px-4 py-2.5 text-base text-rotary-navy placeholder:text-slate-500 focus:border-rotary-blue focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rotary-navy"
          >
            Comment or Question <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Please share details regarding your message, visit dates, or collaborative opportunity..."
            className="w-full rounded-xl border border-rotary-border bg-rotary-surface/60 px-4 py-3 text-base text-rotary-navy placeholder:text-slate-500 focus:border-rotary-blue focus:bg-white"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-rotary-gold px-7 py-3 text-sm font-semibold text-rotary-navy shadow-sm transition hover:bg-rotary-gold-hover"
          >
            <span>Submit</span>
          </button>
        </div>

        {mailtoHref && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-xl border border-rotary-blue/30 bg-rotary-blue-soft p-4 text-sm text-rotary-navy"
          >
            Your email draft has been prepared. If your email app did not open automatically,{" "}
            <a href={mailtoHref} className="font-semibold underline">
              click here to launch your email client
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${SITE_INFO.secretariat.primaryEmail}`}
              className="font-semibold underline"
            >
              {SITE_INFO.secretariat.primaryEmail}
            </a>{" "}
            directly.
          </div>
        )}
      </form>
    </div>
  );
}
