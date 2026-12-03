"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, SITE_INFO } from "@/data/site";

export default function Navbar({ currentPath = "/" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-rotary-navy/10 bg-white/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-rotary-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="/"
          className="flex shrink-0 items-center rounded-lg py-0.5 focus-visible:outline-rotary-gold"
          aria-label={`${SITE_INFO.name} — Home`}
        >
          <img
            src="/images/rotary-logo.svg"
            alt={`${SITE_INFO.name} Logo`}
            width={190}
            height={71}
            className="h-11 w-auto sm:h-12"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          <nav aria-label="Primary">
            <ul className="flex items-center gap-5 xl:gap-7">
              {NAV_LINKS.map((link) => {
                const isActive = currentPath === link.href;
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative inline-flex items-center whitespace-nowrap py-2 text-[14px] tracking-wide transition-colors ${
                        isActive
                          ? "font-semibold text-rotary-blue after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-rotary-gold"
                          : "font-medium text-rotary-navy/85 hover:text-rotary-blue"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <a
            href="/contact-us/"
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-rotary-navy px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-rotary-blue"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-rotary-gold" aria-hidden="true" />
            <span>Join Club</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-rotary-navy/15 bg-rotary-cream px-4 text-xs font-semibold uppercase tracking-wider text-rotary-navy transition hover:border-rotary-blue hover:bg-rotary-blue-soft lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="primary-mobile-nav"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          {menuOpen ? (
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="primary-mobile-nav"
          aria-label="Mobile Primary"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-rotary-navy/10 bg-white px-4 py-5 shadow-xl lg:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = currentPath === link.href;
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-12 items-center justify-between rounded-xl px-4 text-base transition ${isActive
                      ? "bg-rotary-blue-soft font-semibold text-rotary-blue"
                      : "font-medium text-rotary-navy hover:bg-rotary-cream"
                      }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className="h-2 w-2 rounded-full bg-rotary-gold"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mx-auto mt-4 max-w-7xl border-t border-rotary-navy/10 pt-4">
            <a
              href="/contact-us/"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 w-full items-center justify-center rounded-full bg-rotary-gold px-6 text-sm font-semibold text-rotary-navy transition hover:bg-rotary-gold-hover"
            >
              Join Club
            </a>
            <p className="mt-3 text-center text-xs text-rotary-muted">
              {SITE_INFO.meeting.schedule} · {SITE_INFO.meeting.venue}
            </p>
          </div>
        </nav>
      )}
    </header>
  );
}
