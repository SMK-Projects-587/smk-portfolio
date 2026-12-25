'use client';

import Image from 'next/image';
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import Asterisk from '@/components/ui/Asterisk';
import LineIcon from '@/components/ui/LineIcon';
import { type ServiceDetails, ServiceModal } from './ServiceModal';
import './Services.css';

// A service with its own carousel slide, where the summary is shown
type Slide = ServiceDetails & { summary: string };

const webDesign: Slide = {
  title: 'Web design',
  summary:
    'We design pages that help customers find your products, book a visit or get in touch.',
  details:
    'We plan every page around what your customers come to do, then design it for phones and desktops alike. You see and approve the design before any code is written.',
  deliverables: [
    'Page structure and user flows',
    'Desktop and mobile designs',
    'A visual style that fits your brand',
  ],
  art: 'web-design',
};

const development: Slide = {
  title: 'Development',
  summary:
    'We build responsive websites and online stores that fit the way you work.',
  details:
    'We turn the approved design into a fast, responsive website, built with modern tools and tested on real phones and browsers before it goes live.',
  deliverables: [
    'A fast, responsive build',
    'Contact and booking forms',
    'Search-friendly page setup',
  ],
  art: 'development',
};

const onlineStores: ServiceDetails = {
  title: 'Online stores',
  details:
    'We set up your catalogue, cart and checkout so customers can order from any device, and connect the payment options your business needs.',
  deliverables: [
    'Product catalogue and pages',
    'Cart and checkout',
    'Payment gateway setup',
  ],
  art: 'development',
};

const support: Slide = {
  title: 'Ongoing support',
  summary:
    'After launch, the same three people who built your site are here to keep it running.',
  details:
    'We keep your site updated and secure, fix issues quickly and make changes as your business grows, so you always talk to the people who know your site.',
  deliverables: [
    'Updates and security fixes',
    'Content and design changes',
    'Direct contact with the team',
  ],
  art: 'support',
};

// The carousel's stops in scroll order: one slide per service, then the overview
const slides = [webDesign, development, support];
const OVERVIEW = slides.length;
const STOP_COUNT = slides.length + 1;
const overviewServices = [
  { service: webDesign, icon: '/services/icon-web-design.webp' },
  { service: development, icon: '/services/icon-development.webp' },
  { service: onlineStores, icon: '/services/icon-online-stores.webp' },
  { service: support, icon: '/services/icon-ongoing-support.webp' },
];
// Icon files are square, drawn at up to 48px (2x for sharp screens)
const ICON_PX = 96;

const navItems: { label: string; icon: ReactNode }[] = [
  {
    label: 'Web design',
    icon: (
      <>
        <path d="M12 2.5 18.5 10 12 21.5 5.5 10Z" />
        <path d="M12 2.5v7.5" />
        <circle cx="12" cy="12" r="1.6" />
      </>
    ),
  },
  { label: 'Development', icon: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /> },
  {
    label: 'Support',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6" />
      </>
    ),
  },
  {
    label: 'All services',
    icon: (
      <path d="M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z" />
    ),
  },
];

// Black pill button
const pillClass =
  'bg-ink text-cream inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium whitespace-nowrap transition-opacity hover:opacity-80 md:h-12';
// Small, widely spaced uppercase label
const labelClass = 'text-ink/70 text-[0.6875rem] tracking-[0.28em]';
// Large bold heading shared by the slides and the overview (each sets its tracking)
const headingClass =
  'md:text-hero text-[clamp(2.25rem,10vw,3rem)] leading-[0.95] font-bold';

// Where a layer is relative to the current stop; Services.css animates each state
const stateOf = (stop: number, current: number) =>
  stop < current ? 'past' : stop === current ? 'active' : 'future';

export function Services() {
  const [current, setCurrent] = useState(0);
  // The service shown in the details modal stays set after it closes, so the
  // modal keeps its content while it fades out
  const [shownService, setShownService] = useState<ServiceDetails | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const openDetails = (service: ServiceDetails) => {
    setShownService(service);
    setModalOpen(true);
  };
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Which stop the pinned stage shows follows how far the page has scrolled
  // through the track. --stop-progress (0–1, within the current stop) drives
  // the active nav line straight from CSS, so it doesn't re-render React.
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable = track.offsetHeight - stage.offsetHeight;
      const passed = -track.getBoundingClientRect().top / scrollable;
      const progress = Math.min(Math.max(passed, 0), 1) * STOP_COUNT;
      const stop = Math.min(Math.floor(progress), STOP_COUNT - 1);
      track.style.setProperty('--stop-progress', String(progress - stop));
      setCurrent(stop);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Scroll to where a stop begins; the scroll handler above then shows it
  const goTo = (stop: number) => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const scrollable = track.offsetHeight - stage.offsetHeight;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: trackTop + (scrollable * stop) / STOP_COUNT + 1 });
  };

  const onOverview = current === OVERVIEW;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="px-4 md:px-12"
    >
      <div ref={trackRef} className="services-track">
        <div
          ref={stageRef}
          className="sticky top-0 flex h-svh flex-col py-4 md:py-6"
        >
          <div className="bg-cream relative min-h-0 flex-1 overflow-hidden rounded-3xl">
            {slides.map((service, stop) => (
              <div
                key={service.art}
                aria-hidden
                data-art={service.art}
                data-state={stateOf(stop, current)}
                className="services-layer"
              />
            ))}
            <div aria-hidden className="services-veil" />
            <div
              aria-hidden
              data-art="all-services"
              data-state={stateOf(OVERVIEW, current)}
              className="services-layer"
            />

            {/* Service slides: shared label and button, one heading and text per slide */}
            <div
              inert={onOverview}
              data-state={onOverview ? 'past' : 'active'}
              className="services-fade absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            >
              <Asterisk
                className="services-spin size-7"
                style={{ transform: `rotate(${current * 90}deg)` }}
              />
              <h2 id="services-heading" className={`${labelClass} mt-4`}>
                OUR SERVICES
              </h2>
              <div className="mt-5 grid">
                {slides.map((service, stop) => (
                  <div
                    key={service.title}
                    aria-hidden={stop !== current}
                    data-state={stateOf(stop, current)}
                    className="services-fade col-start-1 row-start-1"
                  >
                    <h3 className={`${headingClass} tracking-[-0.035em]`}>
                      {service.title}
                      <span className="text-olive">.</span>
                    </h3>
                    <p className="text-ink/75 mx-auto mt-4 max-w-md text-sm leading-relaxed md:text-base">
                      {service.summary}
                    </p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  openDetails(slides[Math.min(current, OVERVIEW - 1)])
                }
                className={`${pillClass} mt-8 cursor-pointer`}
              >
                View details
                <LineIcon className="size-4">
                  <path d="M12 5v14M5 12h14" />
                </LineIcon>
              </button>

              <div className="text-ink/70 absolute right-5 bottom-5 flex items-center gap-2 text-[0.625rem] tracking-[0.28em]">
                <LineIcon className="size-5">
                  <rect x="7" y="3" width="10" height="18" rx="5" />
                  <path className="services-wheel" d="M12 7v3" />
                </LineIcon>
                SCROLL
              </div>
            </div>

            {/* Overview: every service, each row opening its details.
                Mobile: heading, rows, then the call button, centred.
                Desktop: heading and button on the left, rows on the right. */}
            <div
              inert={!onOverview}
              data-state={stateOf(OVERVIEW, current)}
              className="services-overview absolute inset-0 flex flex-col items-center justify-center gap-6 overflow-y-auto px-4 py-6 text-center md:grid md:grid-cols-2 md:content-center md:items-start md:gap-x-[8%] md:gap-y-0 md:px-[5%] md:text-left"
            >
              <div className="services-rise md:self-end">
                <Asterisk className="mx-auto block size-7 md:mx-0" />
                <p className={`${labelClass} mt-4`}>OVERVIEW</p>
                <h3 className={`${headingClass} mt-3 tracking-[-0.055em]`}>
                  All services<span className="text-olive">.</span>
                </h3>
              </div>
              <ul className="w-full md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
                {overviewServices.map(({ service, icon }, row) => (
                  <li
                    key={service.title}
                    style={{ '--order': row + 1 } as CSSProperties}
                    className="services-rise border-olive/25 border-b first:border-t"
                  >
                    <button
                      type="button"
                      onClick={() => openDetails(service)}
                      className="group flex min-h-12 w-full cursor-pointer items-center gap-2.5 py-2.5 text-left md:gap-5 md:py-5"
                    >
                      <Image
                        src={icon}
                        alt=""
                        width={ICON_PX}
                        height={ICON_PX}
                        className="size-7 shrink-0 md:size-11"
                      />
                      <span className="min-w-0 flex-1 text-[0.9375rem] font-semibold tracking-tight md:text-[1.625rem]">
                        {service.title}
                      </span>
                      <span className="border-olive text-olive-dark group-hover:bg-olive-dark group-hover:text-cream group-focus-visible:bg-olive-dark group-focus-visible:text-cream inline-flex h-8 w-[5.75rem] shrink-0 items-center justify-center rounded-full border text-xs font-medium transition-[background-color,color,scale] duration-[225ms] motion-safe:group-hover:scale-[1.03] md:h-10 md:w-32 md:text-sm">
                        View details
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`${pillClass} services-rise md:mt-8 md:justify-self-start`}
              >
                Book a Call
              </a>
            </div>
          </div>

          <nav
            aria-label="Services"
            className="mt-3 grid grid-cols-4 gap-2 md:mt-4 md:gap-6"
          >
            {navItems.map(({ label, icon }, stop) => {
              const active = stop === current;
              return (
                <button
                  key={label}
                  type="button"
                  aria-current={active}
                  onClick={() => goTo(stop)}
                  className={`relative flex cursor-pointer flex-col items-center gap-1.5 pt-3 text-[0.6875rem] transition-colors md:flex-row md:justify-center md:gap-2 md:pt-4 md:text-sm ${active ? 'text-ink' : 'text-ink/50 hover:text-ink/80'}`}
                >
                  <span aria-hidden className="services-line" />
                  <LineIcon
                    className={`size-4 md:size-[1.125rem] ${active ? 'text-olive' : ''}`}
                  >
                    {icon}
                  </LineIcon>
                  {label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <ServiceModal
        service={shownService}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
