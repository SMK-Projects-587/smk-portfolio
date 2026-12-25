'use client';

import { useEffect, useRef } from 'react';
import Asterisk from '@/components/ui/Asterisk';
import LineIcon from '@/components/ui/LineIcon';

export type ServiceDetails = {
  title: string;
  details: string;
  deliverables: string[];
  // Artwork key, matched by the [data-art] rules in Services.css
  art: string;
};

export function ServiceModal({
  service,
  open,
  onClose,
}: {
  // The last service opened. It stays set after closing, so the content is
  // still there while the dialog fades out.
  service: ServiceDetails | null;
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  // Opened as a modal dialog, the browser traps focus inside it, closes it on
  // Escape and returns focus to the button that opened it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) dialog.showModal();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="service-modal-title"
      onClose={onClose}
      // A click on the backdrop lands on the dialog itself, not on its card
      onClick={(e) => e.target === e.currentTarget && close()}
      className="services-modal bg-cream text-ink shadow-ink/25 m-auto max-h-[90dvh] w-[min(100%-2rem,62.5rem)] overflow-hidden rounded-[2rem] shadow-2xl"
    >
      {service && (
        <>
          {/* Outside the scrolling area, so it stays in reach on short screens.
              Opaque on phones, where it sits over the artwork. */}
          <button
            type="button"
            aria-label="Close dialog"
            onClick={close}
            className="bg-cream md:bg-olive/15 hover:bg-olive-deep hover:text-cream absolute top-6 right-6 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full transition duration-200 ease-out hover:shadow-md motion-safe:hover:scale-105 motion-safe:active:scale-95"
          >
            <LineIcon className="size-[1.125rem]">
              <path d="M6 6l12 12M18 6L6 18" />
            </LineIcon>
          </button>

          {/* Phones: artwork banner above the text, the whole card scrolls.
              Desktop: artwork fills the left 40%, only the text side scrolls. */}
          <div className="grid max-h-[inherit] overflow-y-auto md:grid-cols-[2fr_3fr] md:overflow-hidden">
            <div
              aria-hidden
              data-art={service.art}
              className="services-crop h-44 md:h-auto"
            />

            <div className="p-6 md:max-h-[inherit] md:overflow-y-auto md:p-10">
              <p className="text-ink/70 flex items-center gap-2 text-[0.8125rem] font-medium tracking-[0.2em]">
                <Asterisk className="size-3.5" />
                SMK SERVICES
              </p>
              <h2
                id="service-modal-title"
                className="mt-4 text-[2.125rem] leading-none font-bold tracking-[-0.04em] md:text-[clamp(2.5rem,4vw,3.375rem)]"
              >
                {service.title}
                <span className="text-olive">.</span>
              </h2>
              <p className="text-ink/80 mt-5 text-base leading-[1.6] md:text-[1.1875rem]">
                {service.details}
              </p>

              <ul className="divide-ink/10 mt-6 divide-y">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 py-4 text-base font-medium md:text-[1.0625rem]"
                  >
                    <span className="bg-olive/15 text-olive-dark flex size-6 shrink-0 items-center justify-center rounded-full">
                      <LineIcon className="size-3.5">
                        <path d="M5 12l5 5 9-10" />
                      </LineIcon>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={close}
                className="bg-ink text-cream hover:bg-olive-deep mt-8 inline-flex h-14 w-full items-center justify-center rounded-full px-7 text-[0.9375rem] font-medium whitespace-nowrap transition duration-200 ease-out motion-safe:hover:-translate-y-0.5 md:w-auto"
              >
                Book a Call
              </a>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
