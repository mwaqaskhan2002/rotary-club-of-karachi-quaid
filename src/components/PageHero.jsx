export default function PageHero({ title, subtitle, breadcrumbs = [], eyebrow }) {
  return (
    <section className="relative overflow-hidden bg-rotary-navy py-16 text-white sm:py-20">
      <img
        src="/images/inner-page-hero-section1.jpg"
        alt=""
        fetchPriority="high"
        width={1600}
        height={500}
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-rotary-navy via-rotary-navy/90 to-rotary-blue/75"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/80">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="flex items-center gap-2">
                    {index > 0 && (
                      <span aria-hidden="true" className="text-rotary-gold">
                        /
                      </span>
                    )}
                    {isLast || !crumb.href ? (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className="font-medium text-rotary-gold"
                      >
                        {crumb.label}
                      </span>
                    ) : (
                      <a
                        href={crumb.href}
                        className="transition hover:text-rotary-gold hover:underline"
                      >
                        {crumb.label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-rotary-gold">
            {eyebrow}
          </p>
        )}

        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
