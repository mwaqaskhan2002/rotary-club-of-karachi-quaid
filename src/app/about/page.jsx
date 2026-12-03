import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { CORE_FOCUS_AREAS, SITE_INFO } from "@/data/site";

export const metadata = {
  title: "About Us",
  description:
    "Learn about the Rotary Club of Karachi Quaid (RID 3271), our club, Service Above Self values, The Four-Way Test, club fellowship meetings, and core focus areas.",
  openGraph: {
    title: "About US",
    description:
      "Serving communities in Karachi across healthcare, education, clean water, and youth empowerment.",
  },
};

const FOUR_WAY_TEST = [
  {
    number: "01",
    question: "Is it the TRUTH?",
    detail: "Every commitment, partnership, and public report is anchored in honesty.",
  },
  {
    number: "02",
    question: "Is it FAIR to all concerned?",
    detail: "Resources are directed equitably to underserved families and neighborhoods.",
  },
  {
    number: "03",
    question: "Will it build GOODWILL and BETTER FRIENDSHIPS?",
    detail: "We unite professionals and welfare partners in lasting civic trust.",
  },
  {
    number: "04",
    question: "Will it be BENEFICIAL to all concerned?",
    detail: "Projects are designed for measurable, long-term community dignity.",
  },
];

export default function AboutPage() {
  return (
    <PageShell currentPath="/about/">
      <PageHero
        eyebrow={`Rotary International ${SITE_INFO.district}`}
        title="About Us"
        subtitle="Connecting people in Karachi through fellowship, ethical leadership, and community service."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* 1. Our Story & Legacy — Asymmetric Editorial Split with Dedicated Fellowship Image */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-0.5 w-8 rounded-full bg-rotary-gold"
                />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-rotary-blue">
                  Our Club · {SITE_INFO.district}
                </span>
              </div>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-rotary-navy sm:text-4xl">
                A Community of Fellowship and{" "}
                <span className="text-rotary-blue">Local Impact</span>
              </h2>

              <p className="text-base leading-[1.75] text-rotary-muted">
                Founded by{" "}
                <strong className="font-semibold text-rotary-navy">
                  PDG Muhammad Rizwan Adhia
                </strong>{" "}
                and part of Rotary International{" "}
                {SITE_INFO.district}, the{" "}
                <strong className="font-semibold text-rotary-navy">
                  {SITE_INFO.name}
                </strong>{" "}
                brings together respected business leaders, professionals, and
                philanthropists united by Rotary&apos;s enduring motto:{" "}
                <strong className="font-semibold text-rotary-navy">
                  {SITE_INFO.motto}
                </strong>
                .
              </p>

              <p className="text-base leading-[1.75] text-rotary-muted">
                Our club connects people through fellowship, friendship, and a shared interest in community service in Karachi.
              </p>

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                <div className="rounded-xl border border-rotary-navy/10 bg-rotary-cream px-4 py-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-rotary-blue">
                    Rotary District
                  </p>
                  <p className="mt-1 text-sm font-bold text-rotary-navy">
                    RID 3271
                  </p>
                </div>
                <div className="rounded-xl border border-rotary-navy/10 bg-rotary-cream px-4 py-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-rotary-blue">
                    Club Motto
                  </p>
                  <p className="mt-1 text-sm font-bold text-rotary-navy">
                    Service Above Self
                  </p>
                </div>
                <div className="rounded-xl border border-rotary-navy/10 bg-rotary-cream px-4 py-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-rotary-blue">
                    Fellowship
                  </p>
                  <p className="mt-1 text-sm font-bold text-rotary-navy">
                    Contact the secretariat
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial Framed About Photograph */}
            <div className="lg:col-span-6">
              <div className="relative pt-4 sm:pr-5">
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 bottom-12 left-8 rounded-3xl bg-rotary-blue-soft"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 -right-3 hidden grid-cols-2 gap-2 sm:grid"
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-1 w-1 rounded-full bg-rotary-gold/55"
                    />
                  ))}
                </div>

                <div className="relative z-10 overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_24px_55px_-18px_rgba(3,37,76,0.22)]">
                  <img
                    src="/images/about-club-fellowship.jpg"
                    alt="Rotary Club of Karachi Quaid members and business leaders planning community initiatives together"
                    loading="lazy"
                    width={1200}
                    height={675}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <div className="relative z-20 mx-3 -mt-9 flex items-center gap-4 rounded-2xl border border-rotary-navy/8 bg-white px-5 py-4 shadow-[0_18px_40px_-14px_rgba(3,37,76,0.18)] sm:mr-14 sm:ml-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rotary-navy text-rotary-gold">
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-rotary-blue">
                      Chartered Leadership &amp; Fellowship
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-rotary-navy">
                      Business &amp; Community Fellowship
                    </p>
                    <p className="text-xs text-rotary-muted">
                      Rotary Club of Karachi Quaid ? District 3271
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Mission, Vision & The Four-Way Test */}
      <section className="bg-rotary-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: The Rotary Four-Way Test Navy Feature */}
            <div className="relative overflow-hidden rounded-3xl bg-rotary-navy p-7 text-white shadow-xl sm:p-9 lg:col-span-5">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-rotary-gold"
              />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-rotary-gold">
                The Rotary Compass
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                The Four-Way Test
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                Of the things we think, say, or do—every initiative at{" "}
                {SITE_INFO.shortName} is measured against Rotary International&apos;s
                timeless ethical benchmark:
              </p>

              <ol className="mt-6 space-y-4">
                {FOUR_WAY_TEST.map((item) => (
                  <li
                    key={item.number}
                    className="flex items-start gap-3.5 rounded-2xl bg-rotary-navy-mid/90 p-4 ring-1 ring-white/10"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rotary-gold/40 bg-rotary-gold/15 font-display text-xs font-bold text-rotary-gold">
                      {item.number}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {item.question}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right: Mission, Vision & Principles */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div className="rounded-3xl border border-rotary-navy/10 bg-white p-7 shadow-[0_8px_28px_-14px_rgba(3,37,76,0.1)] sm:p-8">
                <span className="inline-block rounded-full bg-rotary-blue-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-rotary-blue">
                  Rotary Mission
                </span>
                <h3 className="mt-3 text-xl font-bold text-rotary-navy sm:text-2xl">
                  Service, Integrity &amp; Understanding
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-rotary-muted sm:text-base">
                  Rotary connects professional and community leaders to serve others, act with integrity, and encourage understanding and peace through fellowship.
                </p>
              </div>

              <div className="rounded-3xl border border-rotary-navy/10 bg-white p-7 shadow-[0_8px_28px_-14px_rgba(3,37,76,0.1)] sm:p-8">
                <span className="inline-block rounded-full bg-rotary-gold-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-rotary-navy">
                  Rotary Vision
                </span>
                <h3 className="mt-3 text-xl font-bold text-rotary-navy sm:text-2xl">
                  People Working Together for Lasting Change
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-rotary-muted sm:text-base">
                  Rotary envisions people joining forces to make enduring improvements in their communities and beyond, while growing through service.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-rotary-navy/10 bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-rotary-blue">
                    Transparency
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-rotary-muted">
                    Integrity in decisions and responsible use of resources.
                  </p>
                </div>
                <div className="rounded-2xl border border-rotary-navy/10 bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-rotary-blue">
                    Partnerships
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-rotary-muted">
                    Collaborating with welfare trusts, schools, and hospitals.
                  </p>
                </div>
                <div className="rounded-2xl border border-rotary-navy/10 bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-rotary-blue">
                    Continuity
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-rotary-muted">
                    A shared commitment to fellowship and community service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How We Serve — Core Focus Areas & Civic Partnerships */}
      <section className="bg-rotary-surface py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-rotary-blue">
                Community Service Priorities
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-rotary-navy sm:text-4xl">
                What Guides Our Work Across Karachi
              </h2>
              <p className="text-base leading-relaxed text-rotary-muted">
                Every scholarship, free medical camp, RO water filtration plant,
                and youth mentorship program reflects our four core pillars of
                community service—delivered alongside trusted local partners
                across District 3271.
              </p>
              <div
                aria-hidden="true"
                className="h-1 w-14 rounded-full bg-rotary-gold"
              />
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="/projects/"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-rotary-navy px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-rotary-blue"
                >
                  <span>Explore Our Projects</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <a
                  href="/leadership/"
                  className="inline-flex min-h-11 items-center rounded-full border border-rotary-navy/20 bg-white px-5 py-2.5 text-sm font-semibold text-rotary-navy transition hover:border-rotary-blue hover:text-rotary-blue"
                >
                  Meet Our Leadership
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {CORE_FOCUS_AREAS.map((area) => (
                <div
                  key={area.id}
                  className="rounded-2xl bg-white p-7 shadow-[0_8px_28px_-14px_rgba(3,37,76,0.12)] ring-1 ring-rotary-navy/6 transition duration-200 hover:-translate-y-0.5 hover:ring-rotary-blue/25"
                >
                  <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-rotary-blue-soft">
                    <img
                      src={area.icon}
                      alt={area.alt}
                      loading="lazy"
                      width={28}
                      height={28}
                      className="h-7 w-7 object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-rotary-navy">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-rotary-muted">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Club Milestones, Club Fellowship & Secretariat */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-rotary-blue">
              Milestones &amp; Fellowship
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-rotary-navy sm:text-4xl">
              Fellowship &amp; Club Secretariat
            </h2>
            <p className="mt-3 text-base text-rotary-muted">
              Contact the secretariat to learn about club meetings, visits, and opportunities to get involved.
            </p>
          </div>

          {/* Club Meeting Venue & Club Secretariat */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-rotary-navy/10 bg-rotary-navy p-7 text-white sm:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-rotary-gold">
                  Club Fellowship
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  Where &amp; When We Meet
                </h3>
                <p className="mt-3 text-base font-semibold text-rotary-gold">
                  {SITE_INFO.meeting.schedule}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white/80">
                  {SITE_INFO.meeting.venue}, {SITE_INFO.meeting.address}
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={SITE_INFO.meeting.mapsUrl}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-rotary-gold/60 px-5 py-2 text-xs font-semibold text-rotary-gold transition hover:bg-rotary-gold hover:text-rotary-navy"
                >
                  <span>Ask About the Next Meeting</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-rotary-navy/10 bg-rotary-blue-soft/65 p-7 sm:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-rotary-blue">
                  Club Administration
                </p>
                <h3 className="mt-2 text-2xl font-bold text-rotary-navy">
                  Club Secretariat
                </h3>
                <p className="mt-3 text-sm font-semibold text-rotary-navy sm:text-base">
                  {SITE_INFO.secretariat.address}
                </p>
                <p className="mt-1 text-sm text-rotary-muted">
                  {SITE_INFO.secretariat.subtitle}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={`mailto:${SITE_INFO.secretariat.primaryEmail}`}
                  className="font-semibold text-rotary-blue underline decoration-rotary-blue/35 underline-offset-4 transition hover:text-rotary-navy"
                >
                  {SITE_INFO.secretariat.primaryEmail}
                </a>
                <a
                  href={SITE_INFO.secretariat.phones[0].href}
                  className="font-semibold text-rotary-blue underline decoration-rotary-blue/35 underline-offset-4 transition hover:text-rotary-navy"
                >
                  {SITE_INFO.secretariat.phones[0].label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageShell>
  );
}
