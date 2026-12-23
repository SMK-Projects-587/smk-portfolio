import type { ReactNode } from 'react';
import Logo from '@/components/ui/Logo';
import ScribbleUnderline from '@/components/ui/ScribbleUnderline';
import { navLinks } from '@/constants/navLinks';
import { services } from '@/constants/services';

const EMAIL = 'smkprojects587@gmail.com';

// Desktop-only link column, separated from its neighbour by a thin rule that
// runs down to the copyright divider (the column holds the gap above it)
function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border-ink/15 hidden self-stretch border-l pb-8 pl-8 lg:block">
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="text-ink/70 mt-3 space-y-1 text-sm">{children}</ul>
    </div>
  );
}

export function Footer() {
  return (
    // Mobile: brand block, then copyright and tagline.
    // Desktop: brand, Navigate and Services columns and a handwritten note in
    // one row, copyright on the left and tagline on the right below.
    <footer className="mx-auto w-full max-w-6xl px-6 md:px-12">
      <div className="border-ink/15 border-t pt-10 pb-8 lg:border-t-0">
        <div className="lg:flex lg:items-start lg:gap-8">
          <div>
            <Logo className="h-8 w-auto" />
            <p className="text-ink/70 mt-4 max-w-sm text-xs leading-relaxed">
              A digital studio by three friends, building thoughtful websites
              for businesses and supporting them beyond launch.
            </p>

            <a
              href={`mailto:${EMAIL}`}
              aria-label={`Email us at ${EMAIL}`}
              className="mt-6 inline-block transition-opacity hover:opacity-60"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-5 fill-none stroke-current"
                strokeWidth="1.6"
                strokeLinejoin="round"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </a>
          </div>

          <FooterColumn title="Navigate">
            {navLinks.map((label) => (
              <li key={label}>
                <a
                  href={`#${label.toLowerCase()}`}
                  className="hover:text-ink transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Services">
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </FooterColumn>

          {/* Desktop only: handwritten sign-off */}
          <div className="ml-auto hidden -rotate-12 self-center pr-8 lg:block">
            <p className="font-script text-2xl leading-tight">
              Let&apos;s
              <br />
              create
              <br />
              something
              <br />
              meaningful.
            </p>
            <ScribbleUnderline className="w-24" />
          </div>
        </div>

        <div className="border-ink/15 text-ink/60 mt-8 border-t pt-6 text-sm lg:mt-0 lg:flex lg:justify-between lg:gap-8">
          <p>© {new Date().getFullYear()} SMK. All rights reserved.</p>
          <p className="mt-1 lg:mt-0">
            Built with care. Supported beyond launch.
          </p>
        </div>
      </div>
    </footer>
  );
}
