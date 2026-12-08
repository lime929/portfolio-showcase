import Image from "next/image";
import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

export default function ProjectCard({ project }) {
  const {
    theme,
    imageCard,
    alt,
    title,
    tagline,
    overview,
    technologies,
    links,
    redirect,
  } = project;
  return (
    <section
      style={{
        "--project-accent": theme.accent,
        "--project-accent-hover": theme.accentHover,
        "--project-accent-text": theme.accentText,
        "--project-on-accent": theme.onAccent,
      }}
      className="relative w-full rounded-2xl bg-white p-4 transition-colors duration-600 ease-in-out hover:scale-[0.99] hover:bg-light-purple sm:p-6"
    >
      <Link
        href={redirect}
        aria-label={`View ${title} project`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-darkest-purple"
      />
      <div className="pointer-events-none relative z-20 grid grid-cols-1 items-center gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-8">
        {imageCard && (
          <div className="w-full overflow-hidden rounded-xl">
            <Image
              src={imageCard}
              alt={alt}
              width={1200}
              height={600}
              sizes="(max-width: 768px) 100vw, 55vw"
              priority
              className="h-auto max-h-[1700px] w-full object-contain"
            />
          </div>
        )}
        <div className="flex h-full flex-col justify-center py-2 md:py-4">
          <h2 className="break-words text-3xl font-semibold leading-[1.05] tracking-tight text-darkest-purple sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-base font-medium text-dark-grey/80 sm:text-lg">
            {tagline}
          </p>
          {overview?.paragraphs?.[0] && (
            <p className="mt-4 leading-relaxed text-dark-grey/90">
              {overview.paragraphs[0]}
            </p>
          )}
          <ul className="pointer-events-none mt-6 flex w-full flex-wrap items-center justify-center gap-2 rounded-2xl bg-dark-grey p-4">
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-[var(--project-accent)]/20 bg-[var(--project-accent)]/[0.07] px-4 py-2 text-xs text-[var(--project-accent-text)] transition-colors duration-300 ease-in-out hover:scale-105 hover:bg-[var(--project-accent)]/[0.16] hover:text-[var(--project-accent-text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--project-accent-hover)]"
              >
                {technology}
              </li>
            ))}
            {links?.github && (
              <li>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto relative z-20 inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-[var(--project-accent)]/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--project-accent-hover)]"
                >
                  GitHub
                  <FaArrowUpRightFromSquare aria-hidden="true" className="ml-2" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
            {links?.live && (
              <li>
                <a
                  href={links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto relative z-20 inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-[var(--project-accent)]/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--project-accent-hover)]"
                >
                  Live
                  <FaArrowUpRightFromSquare aria-hidden="true" className="ml-2" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
