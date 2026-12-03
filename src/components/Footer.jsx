import { FOOTER_QUICK_LINKS, SITE_INFO } from "@/data/site";

function SocialIcon({ name }) {
  if (name === "Facebook") {
    return (
      <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.7v8h3.1Z" />
      </svg>
    );
  }
  if (name === "LinkedIn") {
    return (
      <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.9 8.5a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM5 19.5h3.8V10H5v9.5Zm6.2-9.5h3.6v1.3h.1c.5-.9 1.7-1.6 3.4-1.6 3.6 0 4.3 2.3 4.3 5.4v4.4h-3.8v-3.9c0-.9 0-2.1-1.3-2.1s-1.5 1-1.5 2v4h-3.8V10Z" />
      </svg>
    );
  }
  return (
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
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-rotary-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo & About */}
          <div className="space-y-4">
            <a href="/" className="inline-block" aria-label={`${SITE_INFO.name} Home`}>
              <img
                src="/images/footer-logo.svg"
                alt={`${SITE_INFO.name} Logo`}
                loading="lazy"
                width={200}
                height={56}
                className="h-12 w-auto"
              />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-white/80">
              {SITE_INFO.motto}. Creating lasting change in our communities and around the world.
            </p>
            <p className="text-xs font-medium uppercase tracking-wider text-rotary-gold">
              Rotary International {SITE_INFO.district}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h2 className="mb-4 text-lg font-bold text-rotary-gold">Quick Links</h2>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="inline-flex min-h-8 items-center text-white/80 transition hover:text-rotary-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h2 className="mb-4 text-lg font-bold text-rotary-gold">Contact</h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>Karachi, Pakistan</li>
              <li>
                Email:{" "}
                <a
                  href={`mailto:${SITE_INFO.secretariat.primaryEmail}`}
                  className="text-white underline decoration-white/30 underline-offset-4 transition hover:text-rotary-gold hover:decoration-rotary-gold"
                >
                  {SITE_INFO.secretariat.primaryEmail}
                </a>
              </li>
              <li>
                Phone:{" "}
                <a
                  href={SITE_INFO.secretariat.phones[0].href}
                  className="text-white underline decoration-white/30 underline-offset-4 transition hover:text-rotary-gold hover:decoration-rotary-gold"
                >
                  {SITE_INFO.secretariat.phones[0].label}
                </a>
              </li>
              <li>
                Website:{" "}
                <a
                  href={SITE_INFO.secretariat.districtWebsite.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-white/30 underline-offset-4 transition hover:text-rotary-gold hover:decoration-rotary-gold"
                >
                  {SITE_INFO.secretariat.districtWebsite.label}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h2 className="mb-4 text-lg font-bold text-rotary-gold">Connect</h2>
            <p className="mb-4 text-sm text-white/80">
              Follow our latest projects, fellowships, and district updates.
            </p>
            <div className="flex items-center gap-3">
              {SITE_INFO.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-rotary-gold hover:text-rotary-navy"
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-white/70 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>
            &copy; 2026 {SITE_INFO.name} {SITE_INFO.district}. All Rights Reserved.
          </p>
          <p>
            Powered By{" "}
            <a
              href={SITE_INFO.poweredBy.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/40 underline-offset-2 transition hover:text-rotary-gold"
            >
              {SITE_INFO.poweredBy.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
