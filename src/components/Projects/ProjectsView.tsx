'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import './Projects.css';

export type Project = {
  id: number;
  slug: string;
  name: string;
  live_url: string;
  description?: string;
  image_url?: string;
};

type View = 'showcase' | 'screens';

// Layout toggle: framed cards on a coloured backdrop, or full-bleed screenshots
const views: { id: View; label: string; icon: ReactNode }[] = [
  {
    id: 'showcase',
    label: 'Showcase',
    icon: (
      <path
        fill="currentColor"
        d="M2 2h7v7H2zm9 0h7v7h-7zM2 11h7v7H2zm9 0h7v7h-7z"
      />
    ),
  },
  {
    id: 'screens',
    label: 'Screens',
    icon: (
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="16" height="11" rx="1" />
        <path d="M10 14v3m-3 0h6" />
      </g>
    ),
  },
];

export function ProjectsView({ projects }: { projects: Project[] }) {
  const [view, setView] = useState<View>('showcase');

  return (
    // data-view drives every view-dependent style in Projects.css
    <section
      id="work"
      data-view={view}
      aria-labelledby="work-heading"
      className="px-6 md:px-12"
    >
      <div className="border-ink/15 border-t py-10 md:py-16">
        <div className="work-header">
          <h2 id="work-heading" className="work-heading">
            Selected{' '}
            <span className="work-heading-word">
              <span className="work-orbit" aria-hidden="true">
                <span className="work-orbit-sphere">
                  <span />
                </span>
              </span>
              <span className="work-heading-text">
                work<span className="work-period">.</span>
              </span>
            </span>
          </h2>
          <div className="work-controls" role="group" aria-label="Project view">
            {views.map(({ id, label, icon }) => (
              <button
                key={id}
                type="button"
                className="work-control"
                aria-pressed={view === id}
                onClick={() => setView(id)}
              >
                <svg aria-hidden="true" viewBox="0 0 20 20">
                  {icon}
                </svg>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="work-grid">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} (opens in a new tab)`}
              className="work-card"
            >
              <div className="work-art" data-project={project.slug}>
                <div className="work-screen">
                  {project.image_url ? (
                    <Image
                      src={project.image_url}
                      alt=""
                      fill
                      className="work-screen-image"
                    />
                  ) : (
                    <span
                      className="work-screen-placeholder"
                      aria-hidden="true"
                    >
                      {project.name}
                    </span>
                  )}
                </div>
              </div>
              <div className="work-caption">
                <h3>{project.name}</h3>
                <span className="work-visit">
                  Visit site <span aria-hidden="true">↗</span>
                </span>
              </div>
              {project.description && (
                <p className="work-description">{project.description}</p>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
