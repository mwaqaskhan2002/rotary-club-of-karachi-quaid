export default function CtaBanner({
  eyebrow = "Connect with leadership",
  heading = "Partner with us to create lasting change.",
  description = "Whether through donations, volunteering, or corporate partnerships, your contribution helps us expand our reach and deepen our impact.",
  primaryHref = "/contact-us/",
  primaryLabel = "Join Us Today",
  secondaryHref = "/leadership/",
  secondaryLabel = "Meet Our Leadership",
}) {
  return (
    <section className="bg-rotary-cream py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-rotary-navy px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12 lg:px-14">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-2 bg-rotary-gold"
          />
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rotary-gold">
                {eyebrow}
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {heading}
              </h2>
              <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={primaryHref}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-rotary-gold px-7 py-3 text-sm font-semibold text-rotary-navy shadow-sm transition hover:bg-rotary-gold-hover"
              >
                {primaryLabel}
              </a>
              <a
                href={secondaryHref}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-rotary-navy"
              >
                {secondaryLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
