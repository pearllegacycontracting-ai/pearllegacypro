"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { fullRenovationsGallery } from "@/data/site";

export default function FullRenovationsGrid() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const count = fullRenovationsGallery.length;
  const isOpen = openIndex !== null;

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % count)),
    [count]
  );
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + count) % count)),
    [count]
  );

  // Keyboard navigation while the lightbox is open.
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close, next, prev]);

  // Lock body scroll while the lightbox is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) next();
      else prev();
    }
    touchStartX.current = null;
  }

  const current = openIndex !== null ? fullRenovationsGallery[openIndex] : null;

  return (
    <div>
      <p className="text-charcoal/70 leading-relaxed max-w-2xl mb-10">
        A look inside completed full home renovations across the GTA &mdash;
        from framing and rough-ins to finished kitchens, bathrooms, and
        living spaces.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {fullRenovationsGallery.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-label={`Open image ${i + 1} of ${count}: ${photo.alt}`}
            className="corner-frame group relative block aspect-[3/4] overflow-hidden cursor-pointer"
          >
            <span className="cf-tr absolute" />
            <span className="cf-bl absolute" />
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 ease-elegant group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-matte-black/0 group-hover:bg-matte-black/10 transition-colors duration-300" />
          </button>
        ))}
      </div>

      {isOpen && current && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-matte-black/90 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Close */}
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white text-2xl leading-none hover:border-gold hover:text-gold transition-colors"
          >
            &times;
          </button>

          {/* Prev */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
            className="absolute left-3 md:left-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white hover:border-gold hover:text-gold transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Image */}
          <figure
            className="relative mx-auto flex max-h-[85vh] w-[92vw] max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full" style={{ height: "78vh" }}>
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="92vw"
                className="object-contain"
                priority
              />
            </div>
            <figcaption className="mt-4 text-center text-sm text-soft-gray/80">
              {current.alt}
              <span className="ml-3 text-soft-gray/50">
                {openIndex! + 1} / {count}
              </span>
            </figcaption>
          </figure>

          {/* Next */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-3 md:right-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white hover:border-gold hover:text-gold transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
