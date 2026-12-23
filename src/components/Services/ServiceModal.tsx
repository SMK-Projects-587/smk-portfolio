'use client';

import { useEffect, useRef } from 'react';
import LineIcon from '@/components/ui/LineIcon';

export type ServiceDetails = {
  title: string;
  details: string;
  deliverables: string[];
  // Artwork key, matched by the [data-art] rules in Services.css
  art: string;
};

// Black pill button, shared by the carousel and this modal
export const pillClass =
  'bg-ink text-cream inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium whitespace-nowrap transition-opacity hover:opacity-80 md:h-12';

export function ServiceModal({
  service,
  onClose,
}: {
  service: ServiceDetails | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  // Opened as a modal dialog, the browser traps focus inside it, closes it on
  // Escape and returns focus to the button that opened it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (service && dialog && !dialog.open) dialog.showModal();
  }, [service]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="service-modal-title"
      onClose={onClose}
      // A click on the backdrop lands on the dialog itself, not on its card
      onClick={(e) => e.target === e.currentTarget && close()}
      className="services-modal bg-cream text-ink m-auto max-h-[calc(100svh-2rem)] w-[min(100%-2rem,48rem)] overflow-hidden rounded-3xl shadow-2xl"
    >
      {service && (
        <div className="relative grid max-h-[inherit] overflow-y-auto md:grid-cols-[2fr_3fr]">
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="bg-cream/80 hover:bg-cream absolute top-3 right-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full backdrop-blur-sm transition-colors"
          >
            <LineIcon>
              <path d="M6 6l12 12M18 6L6 18" />
            </LineIcon>
          </button>

          {/* The slide's artwork, cropped to its upper-right sculpture */}
          <div
            aria-hidden
            data-art={service.art}
            className="services-crop h-40 md:h-auto md:min-h-80"
          />

          <div className="p-6 md:p-8">
            <h2
              id="service-modal-title"
              className="text-3xl leading-none font-bold tracking-tight md:text-4xl"
            >
              {service.title}
              <span className="text-olive">.</span>
            </h2>
            <p className="text-ink/70 mt-4 text-sm leading-relaxed md:text-base">
              {service.details}
            </p>

            <ul className="border-ink/15 divide-ink/15 mt-6 divide-y border-y text-sm">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-3 py-3">
                  <LineIcon className="text-olive size-4">
                    <path d="M5 12l5 5 9-10" />
                  </LineIcon>
                  {item}
                </li>
              ))}
            </ul>

            <a href="#contact" onClick={close} className={`${pillClass} mt-6`}>
              Book a Call
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
