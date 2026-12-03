"use client";

import { useEffect, useRef, useState } from "react";

export default function EventsShowcase({ events }) {
  const [gallery, setGallery] = useState(null);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const openerRef = useRef(null);

  const activeEvent = gallery?.event;
  const activePhoto = activeEvent?.photos[gallery.photoIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeEvent && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    }
  }, [activeEvent]);

  useEffect(() => {
    if (!activeEvent) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeEvent]);

  function openGallery(event, photoIndex, opener) {
    openerRef.current = opener;
    setGallery({ event, photoIndex });
  }

  function movePhoto(direction) {
    setGallery((current) => {
      if (!current) return current;
      const total = current.event.photos.length;
      const photoIndex = Math.max(0, Math.min(current.photoIndex + direction, total - 1));
      return photoIndex === current.photoIndex ? current : { ...current, photoIndex };
    });
  }

  function handleGalleryKey(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    movePhoto(event.key === "ArrowLeft" ? -1 : 1);
  }

  function handleClose() {
    setGallery(null);
    openerRef.current?.focus();
  }

  return (
    <section className="bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 border-b border-rotary-navy/10 pb-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-rotary-blue">Event Timeline</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-rotary-navy sm:text-3xl">Club Events &amp; Ceremonies</h2>
          <p className="mt-1 text-sm text-rotary-muted">Explore past ceremonies, meetings and their photo galleries.</p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {events.map((event) => (
            <article key={event.id} id={event.id}
              className="flex min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-rotary-navy/10 bg-white shadow-sm">
              <button type="button" onClick={(click) => openGallery(event, 0, click.currentTarget)}
                aria-label={"Open gallery for " + event.title}
                className="block aspect-[3/2] w-full cursor-pointer bg-rotary-navy focus-visible:-outline-offset-4">
                <img src={event.coverImage} alt="" loading="lazy" className="h-full w-full object-contain" />
              </button>

              {event.photos.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5 border-b border-rotary-navy/10 bg-rotary-cream/60 p-3 sm:gap-2 sm:px-4">
                  {event.photos.map((photo, index) => (
                    <button key={photo.id} type="button"
                      onClick={(click) => openGallery(event, index, click.currentTarget)}
                      aria-label={"Open photo " + (index + 1) + " of " + event.title}
                      className="h-11 w-11 shrink-0 cursor-pointer overflow-hidden rounded-md border border-rotary-navy/15 bg-rotary-navy transition-colors hover:border-rotary-blue sm:w-14">
                      <img src={photo.src} alt="" loading="lazy" className="h-full w-full object-contain" />
                    </button>
                  ))}
                  <span className="ml-auto text-xs font-semibold text-rotary-muted">{event.photos.length} photos</span>
                </div>
              )}

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="text-xs font-semibold text-rotary-blue">{event.date} · {event.venue}</p>
                <h3 className="mt-1.5 text-lg font-bold leading-snug text-rotary-navy sm:text-xl">{event.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-rotary-muted">{event.summary}</p>
                <div className="mt-4 border-t border-rotary-navy/10 pt-2">
                  <button type="button" onClick={(click) => openGallery(event, 0, click.currentTarget)}
                    aria-label={"View details and photos for " + event.title}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-rotary-blue hover:underline">
                    View details &amp; photos <span aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog ref={dialogRef} aria-labelledby="event-modal-title" onClose={handleClose} onKeyDown={handleGalleryKey}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-0 isolate m-auto max-h-[85dvh] w-[calc(100%-1.5rem)] max-w-[960px] overflow-hidden rounded-2xl bg-white p-0 shadow-2xl [clip-path:inset(0_round_1rem)] backdrop:bg-rotary-navy/80 sm:w-[88vw]">
        {activePhoto && (
          <div className="max-h-[85dvh] overflow-y-auto overscroll-contain">
            <header className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-rotary-navy/10 bg-white px-4 py-3 sm:items-center sm:px-5">
              <div>
                <p className="text-xs font-semibold text-rotary-blue">{activeEvent.category} · {activeEvent.year}</p>
                <h2 id="event-modal-title" className="mt-1 text-lg font-bold leading-tight text-rotary-navy sm:text-xl">{activeEvent.title}</h2>
              </div>
              <button ref={closeButtonRef} type="button" onClick={() => dialogRef.current.close()} aria-label="Close gallery"
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-rotary-navy/15 text-2xl font-medium leading-none text-rotary-navy hover:bg-rotary-blue-soft">
                <span aria-hidden="true">&times;</span>
              </button>
            </header>

            <div className="grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
              <div className="min-w-0 border-b border-rotary-navy/10 bg-white lg:border-b-0 lg:border-r">
                <figure>
                  <img src={activePhoto.src} alt={activePhoto.alt} width={activePhoto.width} height={activePhoto.height}
                    className="mx-auto block h-auto max-h-[48dvh] w-auto max-w-full" />
                  <figcaption className="px-4 pt-3 text-sm leading-relaxed text-rotary-muted sm:px-6">
                    {activePhoto.caption}
                  </figcaption>
                </figure>

                {activeEvent.photos.length > 1 && (
                  <div className="flex items-center justify-between gap-2 px-4 py-3 sm:px-6">
                    <button type="button" onClick={() => movePhoto(-1)} aria-label="Previous photo"
                      disabled={gallery.photoIndex === 0}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-rotary-navy/20 bg-white px-3 text-xs font-semibold text-rotary-navy transition-colors enabled:hover:bg-rotary-blue-soft disabled:cursor-not-allowed disabled:opacity-35 sm:px-4">
                      <span aria-hidden="true">&larr;</span> Previous
                    </button>
                    <p aria-live="polite" className="text-xs font-semibold tabular-nums text-rotary-muted">
                      {gallery.photoIndex + 1} / {activeEvent.photos.length}
                    </p>
                    <button type="button" onClick={() => movePhoto(1)} aria-label="Next photo"
                      disabled={gallery.photoIndex === activeEvent.photos.length - 1}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-rotary-gold px-3 text-xs font-semibold text-rotary-navy transition-colors enabled:hover:bg-rotary-gold-hover disabled:cursor-not-allowed disabled:opacity-35 sm:px-4">
                      Next <span aria-hidden="true">&rarr;</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="min-w-0 space-y-4 px-4 py-4 sm:p-5">
                <div>
                  <h3 className="text-lg font-bold text-rotary-navy">About this event</h3>
                  <p className="mt-1 text-xs font-semibold leading-relaxed text-rotary-blue">{activeEvent.date} · {activeEvent.venue}</p>
                </div>
                <div className="space-y-3 text-sm leading-relaxed text-rotary-muted">
                  {activeEvent.details.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                </div>
                {activeEvent.highlights.length > 0 && (
                  <div className="border-t border-rotary-navy/10 pt-4">
                    <h4 className="text-sm font-bold text-rotary-navy">Event highlights</h4>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-rotary-muted marker:text-rotary-blue">
                      {activeEvent.highlights.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
