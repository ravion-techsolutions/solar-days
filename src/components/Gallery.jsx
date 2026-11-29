import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { galleryMedia } from '../data/gallery';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') setActiveIndex((current) => (current + 1) % galleryMedia.length);
      if (event.key === 'ArrowLeft') {
        setActiveIndex((current) => (current - 1 + galleryMedia.length) % galleryMedia.length);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const activeMedia = isOpen ? galleryMedia[activeIndex] : null;

  return (
    <section id="gallery" className="section bg-white">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Solar showcase"
          title="A closer look at solar in everyday spaces"
          copy="A visual collection of homes, rooftops and large-scale solar spaces that show what clean energy can look like."
        />

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryMedia.map((media, index) => (
            <Reveal key={media.id} delay={(index % 3) * 0.05} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open ${media.type}: ${media.caption}`}
                className={`group relative block overflow-hidden rounded-xl bg-mist text-left ${
                  media.compact ? 'mx-auto w-full max-w-[14rem]' : 'w-full'
                }`}
              >
                {media.type === 'video' ? (
                  <video
                    src={media.src}
                    width={media.width}
                    height={media.height}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={media.alt}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <img
                    src={media.src}
                    width={media.width}
                    height={media.height}
                    loading="lazy"
                    alt={media.alt}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/5 to-transparent opacity-80 transition-opacity group-hover:opacity-95" aria-hidden="true" />
                <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-white">{media.caption}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-navy-900 opacity-0 transition-opacity group-hover:opacity-100">
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {isOpen ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-950/95 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Solar media gallery"
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery"
              className="absolute -top-2 right-0 z-10 flex h-11 w-11 touch-manipulation items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:-top-12"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {activeMedia.type === 'video' ? (
              <video
                src={activeMedia.src}
                width={activeMedia.width}
                height={activeMedia.height}
                controls
                autoPlay
                muted
                loop
                playsInline
                aria-label={activeMedia.alt}
                className="mx-auto max-h-[72vh] w-full rounded-xl object-contain"
              />
            ) : (
              <img
                src={activeMedia.src}
                width={activeMedia.width}
                height={activeMedia.height}
                alt={activeMedia.alt}
                className="mx-auto max-h-[72vh] w-full rounded-xl object-contain"
              />
            )}

            <div className="mt-4 flex items-center justify-between gap-4 text-white">
              <p className="text-sm font-semibold">{activeMedia.caption}</p>
              <p className="text-xs font-medium text-white/70">
                {activeIndex + 1} / {galleryMedia.length}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex((current) => (current - 1 + galleryMedia.length) % galleryMedia.length)}
              aria-label="Previous media"
              className="absolute left-0 top-1/2 flex h-11 w-11 -translate-y-1/2 touch-manipulation items-center justify-center rounded-full bg-navy-950/70 text-white transition-colors hover:bg-navy-950 sm:-left-5"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((current) => (current + 1) % galleryMedia.length)}
              aria-label="Next media"
              className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 touch-manipulation items-center justify-center rounded-full bg-navy-950/70 text-white transition-colors hover:bg-navy-950 sm:-right-5"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
