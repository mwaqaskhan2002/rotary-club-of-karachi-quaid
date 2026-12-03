import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { SITE_INFO } from "@/data/site";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Rotary Club of Karachi Quaid (RID 3271). Reach our Muhammadi House secretariat by phone or email, or join our club meetings.",
  openGraph: {
    title: "Contact Us | Rotary Club of Karachi Quaid",
    description:
      "Reach the Rotary Club of Karachi Quaid secretariat in Karachi or attend our club meeting.",
  },
};

export default function ContactPage() {
  return (
    <PageShell currentPath="/contact-us/">
      <PageHero
        eyebrow="Club Secretariat & Membership"
        title="Contact Us"
        subtitle="Reach out regarding club membership, partnerships, visiting Rotarian make-ups, or community initiatives."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-rotary-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Message Composer */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            {/* Secretariat Contact Card */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-rotary-border/70 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="mb-6 text-xl font-bold text-rotary-navy sm:text-2xl">
                  Club Secretariat Office
                </h2>

                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rotary-blue-soft text-rotary-navy"
                    >
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-rotary-blue">
                        Official Address
                      </p>
                      <p className="mt-1 font-semibold text-rotary-navy">
                        {SITE_INFO.secretariat.address}
                      </p>
                      <p className="mt-0.5 text-sm text-rotary-muted">
                        {SITE_INFO.secretariat.subtitle}
                      </p>
                      <a
                        href={SITE_INFO.secretariat.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-block text-sm font-semibold text-rotary-blue underline underline-offset-2 hover:text-rotary-navy"
                      >
                        Open in Google Maps
                      </a>
                    </div>
                  </div>

                  {/* Direct Phones */}
                  <div className="flex gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rotary-blue-soft text-rotary-navy"
                    >
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-rotary-blue">
                        Direct Phone Lines
                      </p>
                      <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                        {SITE_INFO.secretariat.phones.map((phone) => (
                          <a
                            key={phone.href}
                            href={phone.href}
                            className="font-semibold text-rotary-navy underline decoration-rotary-border underline-offset-2 transition hover:text-rotary-blue"
                          >
                            {phone.label}
                          </a>
                        ))}
                      </div>
                      <p className="mt-1 text-sm text-rotary-muted">
                        Fax: {SITE_INFO.secretariat.fax}
                      </p>
                    </div>
                  </div>

                  {/* Emails */}
                  <div className="flex gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rotary-gold-soft text-rotary-navy"
                    >
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="4" />
                        <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-rotary-blue">
                        Official Email Inboxes
                      </p>
                      <ul className="mt-1 space-y-1">
                        {SITE_INFO.secretariat.emails.map((item) => (
                          <li key={item.href}>
                            <a
                              href={item.href}
                              className="text-sm font-semibold text-rotary-navy underline decoration-rotary-border underline-offset-2 transition hover:text-rotary-blue"
                            >
                              {item.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Club Meeting Card */}
              <div className="rounded-3xl bg-rotary-navy p-6 text-white shadow-sm sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-rotary-gold">
                  Club Meeting
                </p>
                <h2 className="mt-2 text-xl font-bold text-white">
                  Where &amp; When Do We Meet
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  Contact the secretariat to confirm the date and venue of the
                  next club meeting in Karachi.
                </p>
                <p className="mt-4 text-xs font-semibold text-rotary-gold">
                  Confirm Meeting Details
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
