import PageShell from "@/components/PageShell";
import {
  CORE_FOCUS_AREAS,
  PROJECTS,
  SITE_INFO,
} from "@/data/site";
import { LEADERSHIP_MEMBERS } from "@/data/leadership";

export const metadata = {
  title: { absolute: "Rotary Club of Karachi Quaid | Service Above Self (RID 3271)" },
  description:
    "Rotary fellowship and community service in Karachi. Explore projects, leadership, and club meetings.",
  openGraph: {
    title: "Rotary Club of Karachi Quaid | Service Above Self",
    description:
      "Connecting people in Karachi through fellowship, leadership, and service.",
    type: "website",
  },
};

export default function HomePage() {
  const featuredLeaders = LEADERSHIP_MEMBERS.filter((member) => member.featured);

  return (
    <PageShell currentPath="/">
      {/* 1. Hero Section — Light Editorial Composition */}
      <section className="relative overflow-hidden bg-white">
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Hero Copy */}
            <div className="space-y-6 lg:col-span-6">
              <div className="animate-hero-1 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="animate-line-grow h-0.5 w-8 rounded-full bg-rotary-gold"
                />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-rotary-blue">
                  Karachi · {SITE_INFO.district}
                </span>
              </div>

              <h1 className="animate-hero-2 text-[2.35rem] font-bold leading-[1.08] tracking-[-0.025em] text-rotary-navy sm:text-5xl lg:text-[3.4rem]">
                <span className="block">Service Above Self:</span>
                <span className="block text-rotary-blue">
                  Empowering Karachi
                </span>
                <span className="block">Through Action</span>
              </h1>

              <p className="animate-hero-3 max-w-lg text-base leading-[1.7] text-rotary-muted">
                {SITE_INFO.description}
              </p>

              <div className="animate-hero-3 flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="/projects/"
                  className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-rotary-gold px-7 py-3 text-sm font-semibold text-rotary-navy shadow-[0_12px_26px_-8px_rgba(247,168,27,0.6)] transition duration-200 hover:-translate-y-0.5 hover:bg-rotary-gold-hover active:translate-y-0"
                >
                  <span>Explore Our Projects</span>
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
                <a
                  href="/about/"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-rotary-navy/20 bg-white px-7 py-3 text-sm font-semibold text-rotary-navy transition duration-200 hover:-translate-y-0.5 hover:border-rotary-blue hover:bg-rotary-blue-soft active:translate-y-0"
                >
                  About Our Club
                </a>
              </div>

              {/* Hero Focus Quick Strip */}
              <div className="animate-hero-4 border-t border-rotary-navy/10 pt-5">
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-rotary-navy">
                  <li className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rotary-blue-soft text-rotary-blue">
                      <svg
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                      </svg>
                    </span>
                    <span>Healthcare</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rotary-blue-soft text-rotary-blue">
                      <svg
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                        <path d="M6 12v5c3 3 9 3 12 0v-5" />
                      </svg>
                    </span>
                    <span>Education</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rotary-blue-soft text-rotary-blue">
                      <svg
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                      </svg>
                    </span>
                    <span>Clean Water</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rotary-blue-soft text-rotary-blue">
                      <svg
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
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
                    </span>
                    <span>Community</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Hero Showcase Photograph with Offset Backdrop & Overlapping Meeting Card */}
            <div className="animate-hero-image lg:col-span-6">
              <div className="relative pt-4 sm:pr-5">
                {/* Offset Soft Blue Backing Layer */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 bottom-14 left-8 rounded-3xl bg-rotary-blue-soft"
                />

                {/* Subtle Gold Dot Accent on Top-Right Edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 -right-3 hidden grid-cols-2 gap-2 sm:grid"
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-1 w-1 rounded-full bg-rotary-gold/50"
                    />
                  ))}
                </div>

                {/* Main Photo Frame */}
                <div className="group relative z-10 overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_24px_55px_-18px_rgba(3,37,76,0.22)]">
                  <img
                    src="/images/home-hero-image.png"
                    alt="Rotary Club of Karachi Quaid community outreach and service activities"
                    fetchPriority="high"
                    width={960}
                    height={660}
                    className="aspect-[16/11] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Overlapping Bottom-Left Meeting Card */}
                <div className="animate-float-gentle relative z-20 mx-3 -mt-10 flex items-center gap-4 rounded-2xl border border-rotary-navy/8 bg-white px-5 py-4 shadow-[0_18px_40px_-14px_rgba(3,37,76,0.18)] sm:mr-16 sm:ml-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rotary-gold text-rotary-navy shadow-xs">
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
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-rotary-blue">
                      Club Fellowship
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-rotary-navy sm:text-base">
                      {SITE_INFO.meeting.schedule}
                    </p>
                    <p className="text-xs text-rotary-muted">
                      {SITE_INFO.meeting.venue}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Recent Projects — Clean 2x2 Editorial Horizontal Cards */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-rotary-navy sm:text-3xl">
              Impact in Action{" "}
              <span aria-hidden="true" className="mx-1.5 font-light text-rotary-navy/35">
                |
              </span>{" "}
              <span className="font-normal text-rotary-navy/85">
                Community Service Priorities
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-rotary-muted sm:text-base">
              Explore areas of service and ask the club about current activities.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-rotary-navy/8 bg-white shadow-[0_10px_30px_-14px_rgba(3,37,76,0.14)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-14px_rgba(3,37,76,0.2)] sm:flex-row"
              >
                <div className="flex flex-1 flex-col justify-center p-6 sm:p-7">
                  <span className="inline-block w-fit rounded-full bg-rotary-blue-soft px-3.5 py-1 text-xs font-semibold text-rotary-blue">
                    {project.category}
                  </span>

                  <h3 className="mt-3.5 text-lg font-bold leading-snug text-rotary-navy">
                    <a
                      href={`/projects/#${project.id}`}
                      className="underline decoration-rotary-navy/30 underline-offset-4 transition hover:text-rotary-blue hover:decoration-rotary-blue"
                    >
                      {project.title}
                    </a>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-rotary-muted">
                    {project.summary}
                  </p>
                </div>

                <a
                  href={`/projects/#${project.id}`}
                  aria-label={project.title}
                  className="block h-52 w-full shrink-0 overflow-hidden bg-rotary-surface sm:h-auto sm:w-48 md:w-52"
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    width={270}
                    height={256}
                    className="h-full w-full object-cover"
                  />
                </a>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <a
              href="/projects/"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-rotary-blue px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rotary-navy"
            >
              Explore All Projects
            </a>
          </div>
        </div>
      </section>

      {/* 4. Core Focus Areas — Editorial Split + Elevated 2x2 Cards */}
      <section className="bg-rotary-surface py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-rotary-blue">
                Community Service Priorities
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-rotary-navy sm:text-4xl">
                Our Core Focus Areas
              </h2>
              <p className="text-base leading-relaxed text-rotary-muted sm:text-lg">
                Addressing critical needs in our community through targeted, sustainable initiatives.
              </p>
              <div
                aria-hidden="true"
                className="h-1 w-14 rounded-full bg-rotary-gold"
              />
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

      {/* 5. Featured Leadership Preview — Compact Portrait Cards */}
      <section className="bg-rotary-navy py-10 text-white sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-rotary-gold">
                Club Governance
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Our Leadership Team
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-white/80">
                Business leaders and philanthropists committed to healthcare, education, clean water, and community development.
              </p>
            </div>
            <a
              href="/leadership/"
              className="inline-flex min-h-10 shrink-0 items-center rounded-full border border-rotary-gold/60 px-5 py-2 text-xs font-semibold text-rotary-gold transition hover:bg-rotary-gold hover:text-rotary-navy sm:text-sm"
            >
              View All
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredLeaders.map((leader) => (
              <article
                key={leader.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-rotary-navy-mid ring-1 ring-white/10 shadow-xl transition duration-200 hover:-translate-y-1"
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-rotary-navy">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    loading="lazy"
                    width={420}
                    height={336}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <span className="inline-block rounded-full border border-rotary-gold/40 bg-rotary-gold/15 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rotary-gold">
                      {leader.badge}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-white">
                      {leader.name}
                    </h3>
                    {leader.designation && (
                      <p className="mt-1 text-xs leading-relaxed text-white/75">
                        {leader.designation}
                      </p>
                    )}
                  </div>

                  {leader.profileSlug && (
                    <div className="mt-3.5 border-t border-white/10 pt-2.5">
                      <a
                        href={`/${leader.profileSlug}/`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-rotary-gold transition hover:text-white"
                      >
                        <span>View Profile Details</span>
                        <span aria-hidden="true">&rarr;</span>
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call to Action — Elevated Gradient Banner */}
      <section className="bg-rotary-cream py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rotary-blue to-rotary-navy px-6 py-12 text-white shadow-2xl sm:px-12 sm:py-14 lg:px-16">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-2 bg-rotary-gold"
            />
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-rotary-gold">
                  Connect with leadership
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  Partner with us to create lasting change.
                </h2>
                <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                  Whether through donations, volunteering, or corporate partnerships, your contribution helps us expand our reach and deepen our impact.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="/contact-us/"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-rotary-gold px-7 py-3 text-sm font-semibold text-rotary-navy shadow-md transition hover:bg-rotary-gold-hover"
                >
                  Join Us Today
                </a>
                <a
                  href="/contact-us/"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-rotary-navy"
                >
                  Contact Leadership
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Club Meeting Schedule Strip */}
      <section className="border-t border-rotary-navy/8 bg-white py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-rotary-navy/8 bg-rotary-cream/80 px-6 py-6 text-center md:flex-row md:px-8 md:text-left">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rotary-navy p-3">
                <img
                  src="/images/handshake-yellow.svg"
                  alt=""
                  loading="lazy"
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.18em] text-rotary-blue">
                  Where and When
                </span>
                <strong className="font-display text-xl font-bold uppercase text-rotary-navy sm:text-2xl">
                  Do We Meet
                </strong>
              </div>
            </div>

            <div className="space-y-1 text-sm text-rotary-muted sm:text-base">
              <p className="font-semibold text-rotary-navy">
                {SITE_INFO.meeting.schedule} · {SITE_INFO.meeting.venue}
              </p>
              <p>{SITE_INFO.meeting.address}</p>
            </div>

            <a
              href={SITE_INFO.meeting.mapsUrl}
              className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-full border border-rotary-blue/25 bg-white px-5 py-2 text-xs font-semibold text-rotary-blue transition hover:border-rotary-blue hover:bg-rotary-blue hover:text-white"
            >
              Meeting Details
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
