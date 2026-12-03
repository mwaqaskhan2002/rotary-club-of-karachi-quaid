import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import {
  CORE_FOCUS_AREAS,
  PROJECTS,
  SITE_INFO,
} from "@/data/site";

export const metadata = {
  title: "Projects",
  description:
    "Explore Rotary Club of Karachi Quaid community service priorities and enquire about current projects.",
  openGraph: {
    title: "Projects | Rotary Club of Karachi Quaid",
    description:
      "Community service priorities in education, healthcare, water, and environmental stewardship.",
  },
};

const PROJECT_HIGHLIGHTS = {
  education: [
    "Student scholarships & learning access",
    "School support opportunities",
  ],
  healthcare: [
    "Preventive medical camps & checkups",
    "Hospital support & polio eradication",
  ],
  "clean-water": [
    "RO water filtration installations",
    "Community partnerships",
  ],
  environment: [
    "Cleaner urban & community spaces",
    "Clean energy & resource awareness",
  ],
};

const EXECUTION_STEPS = [
  {
    step: "01",
    title: "Identify Critical Local Needs",
    detail:
      "Start by understanding the priorities of the community.",
  },
  {
    step: "02",
    title: "Collaborate With Trusted Partners",
    detail:
      "Discuss needs and responsibilities with potential community partners.",
  },
  {
    step: "03",
    title: "Stewardship & Long-Term Continuity",
    detail:
      "The Four-Way Test offers an ethical guide for decisions, relationships, and service.",
  },
];

export default function ProjectsPage() {
  return (
    <PageShell currentPath="/projects/">
      <PageHero
        eyebrow={`Impact in Action · ${SITE_INFO.district}`}
        title="Our Projects"
        subtitle="Explore community service priorities and contact the club for current project details."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />

      {/* 1. Simple 2x2 Projects Grid + Impact Metrics */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col items-start justify-between gap-4 border-b border-rotary-navy/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-rotary-blue">
                Community Initiatives · {PROJECTS.length} Pillars
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-rotary-navy sm:text-3xl">
                Service Across Karachi &amp; Sindh
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-rotary-muted">
                Targeted humanitarian programs in education, healthcare, clean
                drinking water, and environmental sustainability.
              </p>
            </div>
            <a
              href="/contact-us/"
              className="inline-flex min-h-10 shrink-0 items-center rounded-full bg-rotary-gold px-5 py-2 text-xs font-bold text-rotary-navy transition hover:bg-rotary-gold-hover sm:text-sm"
            >
              Sponsor a Project &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PROJECTS.map((project, index) => {
              const highlights = PROJECT_HIGHLIGHTS[project.id] || [];
              return (
                <article
                  id={project.id}
                  key={project.id}
                  className="group flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-rotary-navy/10 bg-rotary-cream shadow-[0_6px_24px_-12px_rgba(3,37,76,0.1)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(3,37,76,0.16)] sm:flex-row"
                >
                  <div className="relative shrink-0 overflow-hidden bg-rotary-navy sm:w-52 md:w-56">
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      width={270}
                      height={256}
                      className="aspect-[270/256] h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-rotary-gold px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-rotary-navy shadow-sm">
                      0{index + 1} · {project.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="text-lg font-bold text-rotary-navy sm:text-xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-rotary-muted">
                        {project.summary}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-rotary-muted/90">
                        {project.details}
                      </p>

                      {highlights.length > 0 && (
                        <ul className="mt-3.5 space-y-1 border-t border-rotary-navy/8 pt-3 text-xs font-medium text-rotary-navy">
                          {highlights.map((point) => (
                            <li key={point} className="flex items-center gap-2">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-rotary-gold"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-4 pt-2">
                      <a
                        href="/contact-us/"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-rotary-blue transition hover:text-rotary-navy sm:text-sm"
                      >
                        <span>Partner on This Cause</span>
                        <span aria-hidden="true">&rarr;</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. Project Delivery Model + Core Focus Areas */}
      <section className="bg-rotary-surface py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left: Navy Execution Model Card */}
            <div className="relative overflow-hidden rounded-3xl bg-rotary-navy p-7 text-white shadow-xl sm:p-8 lg:col-span-5">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-rotary-gold"
              />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-rotary-gold">
                Execution Model
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Planning Community Service
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Community service starts with understanding local needs,
                working with partners, and planning for continuity.
              </p>

              <ol className="mt-6 space-y-4">
                {EXECUTION_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="flex items-start gap-3.5 rounded-2xl bg-rotary-navy-mid/90 p-4 ring-1 ring-white/10"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rotary-gold/40 bg-rotary-gold/15 font-display text-xs font-bold text-rotary-gold">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right: 2x2 Core Focus Areas */}
            <div className="lg:col-span-7">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-rotary-blue">
                  Community Service Priorities
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-rotary-navy sm:text-3xl">
                  Four Core Focus Areas
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {CORE_FOCUS_AREAS.map((area) => (
                  <div
                    key={area.id}
                    className="rounded-2xl bg-white p-6 shadow-[0_8px_28px_-14px_rgba(3,37,76,0.12)] ring-1 ring-rotary-navy/6 transition duration-200 hover:-translate-y-0.5 hover:ring-rotary-blue/25"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-rotary-blue-soft">
                      <img
                        src={area.icon}
                        alt={area.alt}
                        loading="lazy"
                        width={26}
                        height={26}
                        className="h-6 w-6 object-contain"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-rotary-navy">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-rotary-muted">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Community Outreach & Project Coordination */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative pt-4 sm:pr-5">
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 bottom-8 left-8 rounded-3xl bg-rotary-blue-soft"
                />
                <div className="relative z-10 overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_24px_55px_-18px_rgba(3,37,76,0.2)]">
                  <img
                    src="/images/home-hero-image.png"
                    alt="Rotary Club of Karachi Quaid community outreach and education distribution"
                    loading="lazy"
                    width={564}
                    height={500}
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-rotary-blue">
                Youth &amp; Civic Collaboration
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-rotary-navy sm:text-3xl">
                Discuss a Project or Volunteer Opportunity
              </h2>
              <p className="text-sm leading-relaxed text-rotary-muted sm:text-base">
                Contact the club to discuss volunteering, youth engagement, or a potential partnership.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="/contact-us/"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-rotary-gold px-6 py-2.5 text-sm font-semibold text-rotary-navy transition hover:bg-rotary-gold-hover"
                >
                  <span>Volunteer or Donate</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <a
                  href="/leadership/"
                  className="inline-flex min-h-11 items-center rounded-full border border-rotary-navy/20 bg-white px-5 py-2.5 text-sm font-semibold text-rotary-navy transition hover:border-rotary-blue hover:text-rotary-blue"
                >
                  Meet Project Leadership
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Collaborate With Us"
        heading="Support our community projects in Karachi."
        primaryHref="/contact-us/"
        primaryLabel="Partner With Us"
        secondaryHref="/leadership/"
        secondaryLabel="Meet Our Leadership"
      />
    </PageShell>
  );
}
