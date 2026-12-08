import Image from "next/image";
import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

export default function ProjectCard({ project }) {
  const {
    theme,
    image2,
    // use different set of imgs for card preview?
    // image = [another screenshot from project?]
    alt,
    title,
    tagline,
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
      className="relative max-w-[44rem] rounded-2xl bg-white p-6 transition-colors duration-600 ease-in-out hover:scale-98 hover:bg-light-purple"
    >
      <Link
        href={redirect}
        aria-label={`View ${title} project`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-darkest-purple"
      />
      <div className="pointer-events-none relative z-20">
      <div className="flex justify-center items-center">
        {image2 && (
          <Image
            src={image2}
            alt={alt}
            width={1200}
            height={600}
            priority
            className="h-auto w-full max-w-[40rem] rounded-lg"
          />
        )}
      </div>
      <h2 className="max-w-4xl pl-8.5 pt-2 pb-2 break-words text-5xl font-semibold leading-[1.05] tracking-tight text-darkest-purple">
        {title}
      </h2>
      <h4 className="pb-3 pl-8.5 w-[95%]">{tagline}</h4>
      <ul className="pointer-events-none flex w-full flex-wrap items-center justify-center gap-2 rounded-2xl bg-dark-grey p-4">
        {technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-full border border-[var(--project-accent)]/20 bg-[var(--project-accent)]/[0.07] px-4 py-2 text-xs text-[var(--project-accent-text)] hover: bg-[var(--project-accent)]/[0.16] hover:text-[var(--project-accent-text)] transition-colors hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--project-accent-hover)] ease-in-out duration-300"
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
    </section>
  );
}
