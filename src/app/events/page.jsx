import PageShell from "@/components/PageShell";
import EventsShowcase from "@/components/EventsShowcase";
import CtaBanner from "@/components/CtaBanner";
import { CLUB_EVENTS } from "@/data/events";
import { SITE_INFO } from "@/data/site";

export const metadata = {
  title: "Events & Installation Ceremonies",
  description:
    "Explore Rotary Club of Karachi Quaid board meetings, installation ceremonies, District 3271 milestones, and club fellowship schedules.",
  openGraph: {
    title: "Events | Rotary Club of Karachi Quaid",
    description:
      "Archive of Board Meetings, Installation Ceremonies, and club fellowship events across Karachi.",
  },
};

export default function EventsPage() {
  return (
    <PageShell currentPath="/events/">
      <section className="overflow-hidden border-b border-rotary-navy/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16 sm:pt-8 lg:px-8 lg:pb-20">
          <nav aria-label="Breadcrumb" className="mb-8 sm:mb-10">
            <ol className="flex items-center gap-2 text-xs font-medium text-rotary-muted sm:text-sm">
              <li><a href="/" className="transition hover:text-rotary-blue hover:underline">Home</a></li>
              <li aria-hidden="true" className="text-rotary-blue">/</li>
              <li aria-current="page" className="font-semibold text-rotary-navy">Events</li>
            </ol>
          </nav>

          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="motion-safe:animate-hero-1 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-rotary-blue">
                <span aria-hidden="true" className="h-0.5 w-8 shrink-0 bg-rotary-gold" />
                Club life &amp; fellowship
              </p>
              <h1 className="motion-safe:animate-hero-2 mt-4 text-[clamp(2.7rem,4.4vw,3.8rem)] font-bold leading-[1.04] tracking-[-0.045em] text-rotary-navy sm:mt-5">
                Club events{" "}
                <span className="block text-rotary-blue">in Karachi.</span>
              </h1>
              <p className="motion-safe:animate-hero-3 mt-5 max-w-md text-base leading-[1.75] text-rotary-muted">
                Explore installation ceremonies, board meetings and photos from
                past Rotary years, or contact the club about future gatherings.
              </p>
              <div className="motion-safe:animate-hero-3 mt-7">
                <a href="#event-archive"
                  className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-rotary-gold px-6 py-3 text-sm font-semibold text-rotary-navy transition-colors hover:bg-rotary-gold-hover">
                  Browse events
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" width="17" height="17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                    className="transition-transform group-hover:translate-y-0.5 motion-reduce:transform-none">
                    <path d="M12 4v15m-6-6 6 6 6-6" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="motion-safe:animate-hero-image min-w-0 lg:col-span-7">
              <img
                src="/images/events/events-education-hero.webp"
                alt="Illustrative scene of volunteers handing school supplies to students in a Karachi school courtyard"
                fetchPriority="high"
                width={1536}
                height={1024}
                className="block h-auto w-full rounded-2xl sm:rounded-tl-[3rem] sm:rounded-br-[3rem]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Compact Multi-Year Event Grid + Modal Gallery */}
      <div id="event-archive" className="scroll-mt-24">
        <EventsShowcase events={CLUB_EVENTS} />
      </div>

      {/* 3. Club Fellowship Gatherings */}
      <section id="weekly-fellowship" className="scroll-mt-24 border-t border-rotary-navy/8 bg-rotary-cream py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-rotary-navy/10 bg-white p-7 shadow-xs md:flex-row md:items-center md:p-9">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-rotary-blue">
                Visit the Club
              </p>
              <h2 className="text-2xl font-bold text-rotary-navy">
                Club Fellowship Meetings
              </h2>
              <p className="text-sm leading-relaxed text-rotary-muted sm:text-base">
                Contact the secretariat to confirm the next meeting date and
                venue in Karachi. Visiting Rotarians, partners, and prospective
                members can enquire about attending as guests.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href="/contact-us/"
                className="inline-flex min-h-11 items-center rounded-full bg-rotary-navy px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-rotary-blue sm:text-sm"
              >
                RSVP as a Guest
              </a>
              <a
                href={SITE_INFO.meeting.mapsUrl}
                className="inline-flex min-h-11 items-center rounded-full border border-rotary-navy/20 bg-white px-5 py-2.5 text-xs font-semibold text-rotary-navy transition hover:border-rotary-blue hover:text-rotary-blue sm:text-sm"
              >
                Confirm Meeting Details
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Club Events"
        heading="Ask about future ceremonies and fellowship meetings."
        primaryHref="/contact-us/"
        primaryLabel="Contact Club Secretariat"
        secondaryHref="/leadership/"
        secondaryLabel="Meet Our Leadership"
      />
    </PageShell>
  );
}
