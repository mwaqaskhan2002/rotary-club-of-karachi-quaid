import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { SITE_INFO } from "@/data/site";

export const metadata = {
  title: "Our Causes",
  description:
    "Explore Rotary International's seven areas of focus championed locally by Rotary Club of Karachi Quaid (RID 3271): peace, maternal and child health, disease prevention, education, environment, clean water, and local economies.",
  openGraph: {
    title: "Our Causes | Rotary Club of Karachi Quaid",
    description:
      "Seven causes guiding humanitarian service and lasting community impact across Karachi and District 3271.",
  },
};

const SEVEN_CAUSES = [
  {
    number: "01",
    title: "Promoting peace",
    description:
      "Rotary encourages understanding between communities and helps people develop skills for resolving conflict.",
  },
  {
    number: "02",
    title: "Improving maternal and child health",
    description:
      "Rotary supports healthier mothers and children through nutrition, care, and hygiene.",
  },
  {
    number: "03",
    title: "Fighting disease",
    description:
      "Rotary works to prevent illness, improve access to care, and end polio.",
  },
  {
    number: "04",
    title: "Supporting education",
    description:
      "Rotary supports literacy and learning opportunities for children and adults.",
  },
  {
    number: "05",
    title: "Protecting the environment",
    description:
      "Rotary encourages communities to protect ecosystems and use resources responsibly.",
  },
  {
    number: "06",
    title: "Providing clean water",
    description:
      "Rotary supports access to safe water, sanitation, and hygiene.",
  },
  {
    number: "07",
    title: "Growing local economies",
    description:
      "Rotary supports livelihoods, skills, and opportunities for economic participation.",
  },
];

const CORE_CAUSE_PILLARS = [
  {
    id: "cause-education",
    tag: "Education & Literacy",
    title: "Equal Access to Learning for Every Child",
    summary:
      "Breaking barriers to schooling through learning resources, classroom support, and scholarship opportunities so young minds in Karachi can build bright futures.",
    image: "/images/education-image.png",
    alt: "Students supported in their education across Karachi",
  },
  {
    id: "cause-health",
    tag: "Disease Prevention & Care",
    title: "Accessible Healthcare & Polio-Free Futures",
    summary:
      "Protecting mothers, children, and vulnerable families through preventive wellness outreach, clinical support, and unwavering polio eradication advocacy.",
    image: "/images/healthcare.png",
    alt: "Community healthcare and preventive medical consultation in Karachi",
  },
  {
    id: "cause-water",
    tag: "Clean Water & Hygiene",
    title: "Safe Drinking Water as a Daily Dignity",
    summary:
      "Combating waterborne illness and hardship by bringing clean, reliable drinking water access to underserved neighborhoods across Karachi and Sindh.",
    image: "/images/clean-water.png",
    alt: "Community members receiving safe, clean drinking water",
  },
  {
    id: "cause-environment",
    tag: "Environment & Sustainability",
    title: "Protecting Urban Greenery & Clean Spaces",
    summary:
      "Safeguarding local ecosystems through urban greening, clean-energy awareness, and sustainable community stewardship for future generations.",
    image: "/images/environment.png",
    alt: "Community volunteers planting trees for a greener Karachi",
  },
];

const FOUNDATION_PILLARS = [
  {
    title: "Polio Eradication",
    detail:
      "Supporting the goal of ending polio through vaccination and awareness.",
  },
  {
    title: "Water & Sanitation",
    detail:
      "Supporting sustainable access to water, sanitation, and hygiene.",
  },
  {
    title: "Youth Leadership",
    detail:
      "Mentoring Rotaract and Interact youth leaders to champion ethical civic and humanitarian service.",
  },
  {
    title: "Humanitarian Relief",
    detail:
      "Helping communities respond to hardship through service and cooperation.",
  },
];

export default function OurCausesPage() {
  return (
    <PageShell currentPath="/our-causes/">
      <PageHero
        eyebrow={`Rotary International ${SITE_INFO.district}`}
        title="Our Causes"
        subtitle="Bridging civic leadership and community compassion to solve persistent humanitarian challenges across Karachi and the world."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Causes" }]}
      />

      {/* 1. Seven Areas of Focus — Clean Editorial Split + Hairline List */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Editorial Lead & Framed Community Photo */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-0.5 w-8 rounded-full bg-rotary-gold"
                  />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-rotary-blue">
                    Seven Areas of Focus
                  </span>
                </div>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-rotary-navy sm:text-4xl">
                  Focused on What Matters Most
                </h2>
                <p className="mt-3 text-base leading-relaxed text-rotary-muted">
                  For more than a century, Rotary has bridged cultures and
                  connected communities to tackle the most urgent humanitarian
                  needs—turning global goodwill into local action in Karachi.
                </p>
              </div>

              <div className="relative pt-3 sm:pr-4">
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 bottom-8 left-6 rounded-3xl bg-rotary-blue-soft"
                />
                <div className="relative z-10 overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_20px_48px_-18px_rgba(3,37,76,0.22)]">
                  <img
                    src="/images/our-causes-impact.jpg"
                    alt="Rotary Club of Karachi Quaid volunteers providing clean drinking water, wellness supplies, and school notebooks in Karachi"
                    width={1200}
                    height={675}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="relative z-20 mx-3 -mt-7 rounded-2xl border border-rotary-navy/8 bg-white px-5 py-3.5 shadow-[0_14px_34px_-14px_rgba(3,37,76,0.16)] sm:mr-10 sm:ml-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-rotary-blue">
                    {SITE_INFO.name} · {SITE_INFO.district}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-rotary-navy">
                    Seven Areas of Focus
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Crisp Hairline Editorial List */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-rotary-navy/10 border-t border-b border-rotary-navy/10">
                {SEVEN_CAUSES.map((cause) => (
                  <div
                    key={cause.number}
                    className="flex items-start gap-4 py-4 sm:py-5"
                  >
                    <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-rotary-blue-soft font-display text-xs font-bold text-rotary-blue">
                      {cause.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-rotary-navy sm:text-xl">
                        {cause.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-rotary-muted">
                        {cause.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Humanitarian Causes — Clean 2x2 Horizontal Split Cards */}
      <section className="bg-rotary-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-rotary-navy sm:text-3xl">
              Our Causes
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-rotary-muted sm:text-base">
              The core humanitarian causes uniting {SITE_INFO.name} members in
              service across Karachi and Sindh.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {
              CORE_CAUSE_PILLARS.map((cause) => (
                <article
                  key={cause.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-rotary-navy/8 bg-white shadow-[0_10px_30px_-14px_rgba(3,37,76,0.14)] sm:flex-row"
                >
                  <div className="flex flex-1 flex-col justify-center p-6 sm:p-7">
                    <span className="inline-block w-fit rounded-full bg-rotary-blue-soft px-3.5 py-1 text-xs font-semibold text-rotary-blue">
                      {cause.tag}
                    </span>

                    <h3 className="mt-3.5 text-lg font-bold leading-snug text-rotary-navy">
                      {cause.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-rotary-muted">
                      {cause.summary}
                    </p>
                  </div>

                  <div className="h-52 w-full shrink-0 overflow-hidden bg-rotary-surface sm:h-auto sm:w-48 md:w-52">
                    <img
                      src={cause.image}
                      alt={cause.alt}
                      loading="lazy"
                      width={270}
                      height={256}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </article>
              ))
            }
          </div>

          <div className="mt-8">
            <a
              href="/contact-us/"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-rotary-blue px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rotary-navy"
            >
              Support a Cause
            </a>
          </div>
        </div>
      </section>

      {/* 3. Signature Commitment: Ending Polio & The Rotary Foundation */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-rotary-navy/10 bg-rotary-surface p-7 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-0.5 w-8 rounded-full bg-rotary-gold"
                  />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-rotary-blue">
                    Rotary&apos;s Top Priority
                  </span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-rotary-navy sm:text-3xl">
                  Ending Polio Forever &amp; Strengthening Communities
                </h2>
                <p className="text-sm leading-relaxed text-rotary-muted sm:text-base">
                  Through District 3271 Polio Committee leadership and The Rotary
                  Foundation stewardship, {SITE_INFO.name} remains steadfastly
                  committed to a polio-free Pakistan alongside expanding safe
                  drinking water, hospital care, and educational access.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="/contact-us/"
                    className="inline-flex min-h-11 items-center rounded-full bg-rotary-navy px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-rotary-blue"
                  >
                    Support a Cause Today
                  </a>
                  <a
                    href="/leadership/"
                    className="inline-flex min-h-11 items-center rounded-full border border-rotary-navy/20 bg-white px-6 py-2.5 text-sm font-semibold text-rotary-navy transition hover:border-rotary-blue hover:text-rotary-blue"
                  >
                    Meet Club Leadership
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                {FOUNDATION_PILLARS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-rotary-navy/8 bg-white p-5 shadow-xs"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-rotary-blue">
                      {item.title}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-rotary-muted sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Get Involved"
        heading="Champion a cause with Rotary Club of Karachi Quaid."
        primaryHref="/contact-us/"
        primaryLabel="Partner With Us"
        secondaryHref="/projects/"
        secondaryLabel="View Our Projects"
      />
    </PageShell>
  );
}
