import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { LEADERSHIP_MEMBERS } from "@/data/leadership";

export const metadata = {
  title: "Leadership",
  description:
    "Meet the leadership team of Rotary Club of Karachi Quaid (RID 3271) — business leaders and philanthropists dedicated to healthcare, education, clean water, and community service.",
  openGraph: {
    title: "Leadership | Rotary Club of Karachi Quaid",
    description:
      "Meet the club founders, presidents, board chairs, and advisors guiding Rotary Club of Karachi Quaid.",
  },
};

export default function LeadershipPage() {
  return (
    <PageShell currentPath="/leadership/">
      <PageHero
        eyebrow="Club Governance & Board"
        title="Leadership"
        subtitle="Business leaders and philanthropists committed to healthcare, education, clean water, and community development."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Leadership" }]}
      />

      <section className="bg-rotary-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-rotary-navy sm:text-4xl">
              Our Leadership Team
            </h2>
            <p className="mt-3 text-base text-rotary-muted">
              Serving Rotary International District 3271 with integrity, fellowship, and purposeful action.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-2xl bg-rotary-navy-mid p-6 text-center text-white shadow-lg ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div>
                  <div className="flex min-h-8 items-center justify-center">
                    <span className="inline-block rounded-full bg-rotary-gold px-3.5 py-1 text-[11px] font-bold uppercase leading-snug tracking-wide text-rotary-navy">
                      {member.badge}
                    </span>
                  </div>

                  <div className="mx-auto my-5 h-28 w-28 overflow-hidden rounded-full border-[3px] border-rotary-gold p-0.5">
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      width={112}
                      height={112}
                      className="h-full w-full rounded-full object-cover object-top"
                    />
                  </div>

                  <h3 className="text-xl font-semibold text-white">{member.name}</h3>

                  {member.designation && (
                    <p className="mt-2 text-xs leading-relaxed text-rotary-gold">
                      {member.designation}
                    </p>
                  )}
                </div>

                {member.profileSlug && (
                  <div className="mt-6">
                    <a
                      href={`/${member.profileSlug}/`}
                      className="inline-flex min-h-10 items-center justify-center rounded-full bg-rotary-gold px-5 py-2 text-xs font-semibold text-rotary-navy transition hover:bg-rotary-gold-hover"
                    >
                      View Profile Details
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Connect with leadership"
        heading="Want to work with our leadership?"
        description="Reach out about partnerships, donations, or volunteering."
        primaryHref="/contact-us/"
        primaryLabel="Contact Leadership"
        secondaryHref="/projects/"
        secondaryLabel="Explore Our Projects"
      />
    </PageShell>
  );
}
