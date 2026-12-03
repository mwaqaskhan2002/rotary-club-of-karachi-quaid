import PageShell from "@/components/PageShell";

export const metadata = {
  title: "Page Not Found",
  description: "The requested page on Rotary Club of Karachi Quaid could not be found.",
};

export default function NotFound() {
  return (
    <PageShell currentPath="">
      <section className="bg-rotary-cream py-24 text-center">
        <div className="mx-auto max-w-xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rotary-blue">
            404 · Page Not Found
          </p>
          <h1 className="mt-3 text-4xl font-bold text-rotary-navy sm:text-5xl">
            We couldn&apos;t find that page.
          </h1>
          <p className="mt-4 text-base text-rotary-muted">
            The page you requested may have moved to a clean directory route. Use the links below to explore our website.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="/"
              className="inline-flex min-h-12 items-center rounded-full bg-rotary-blue px-7 py-3 text-sm font-semibold text-white transition hover:bg-rotary-blue-dark"
            >
              Return Home
            </a>
            <a
              href="/leadership/"
              className="inline-flex min-h-12 items-center rounded-full border border-rotary-navy/25 bg-white px-7 py-3 text-sm font-semibold text-rotary-navy transition hover:bg-rotary-blue-soft"
            >
              View Leadership
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
