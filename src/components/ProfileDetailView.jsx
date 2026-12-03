import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

export default function ProfileDetailView({ profile }) {
  return (
    <>
      <PageHero
        title={profile.name}
        subtitle={profile.subtitle}
        eyebrow={profile.roleHeading}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Leadership", href: "/leadership/" },
          { label: profile.name },
        ]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-rotary-border/70 bg-rotary-surface shadow-md">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={profile.image}
                    alt={profile.alt}
                    width={600}
                    height={750}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="border-t border-rotary-border/60 bg-rotary-cream px-5 py-4">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rotary-navy">
                    <span className="h-2 w-2 rounded-full bg-rotary-gold" aria-hidden="true" />
                    {profile.roleHeading}
                  </span>
                </div>
              </div>
            </div>

            {/* Biography Column */}
            <div className="lg:col-span-7">
              <div className="space-y-5">
                <h2 className="text-2xl font-bold uppercase tracking-tight text-rotary-navy sm:text-3xl">
                  {profile.roleHeading}
                </h2>

                <div className="space-y-4 text-base leading-relaxed text-rotary-muted">
                  {profile.paragraphs.map((item, idx) => (
                    <p key={idx}>
                      {item.lead && (
                        <strong className="font-semibold text-rotary-navy">
                          {item.lead}
                        </strong>
                      )}
                      {item.text}
                    </p>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <a
                    href="/leadership/"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-rotary-navy px-6 py-2.5 text-sm font-semibold text-rotary-navy transition hover:bg-rotary-navy hover:text-white"
                  >
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                    <span>Back to Leadership</span>
                  </a>

                  <a
                    href="/contact-us/"
                    className="inline-flex min-h-11 items-center rounded-full bg-rotary-gold px-6 py-2.5 text-sm font-semibold text-rotary-navy transition hover:bg-rotary-gold-hover"
                  >
                    Contact Leadership
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
