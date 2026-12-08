import Image from "next/image";
import { FaArrowDownLong, FaArrowUpRightFromSquare } from "react-icons/fa6";

export default function ProjectCard({ project }) {
  const {
    theme,
    image,
    // use different set of imgs for card preview?
    // image = [another screenshot from project?]
    alt,
    title,
    tagline,
    technologies,
    links,
  } = project;
  return (
    <section
      style={{
        "--project-accent": theme.accent,
        "--project-accent-hover": theme.accentHover,
        "--project-accent-text": theme.accentText,
        "--project-on-accent": theme.onAccent,
      }}
      className="max-w-[44rem] bg-white hover:bg-light-purple transition-colors hover:scale-98 ease-in-out duration-600 rounded-2xl p-6"
    >
      <div className="flex justify-center items-center">
        {image && (
          <Image
            src={image}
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
      <ul className="flex flex-wrap gap-2 bg-dark-grey p-3 rounded-2xl w-full justify-center">
        <div className="">
          {technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-full border border-[var(--project-accent)]/20 bg-[var(--project-accent)]/[0.07] px-4 py-2 text-xs text-[var(--project-accent-text)] hover: bg-[var(--project-accent)]/[0.16] hover:text-[var(--project-accent-text)] transition-colors hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--project-accent-hover)] ease-in-out duration-300"
          >
            {technology}
          </li>
        ))}
        </div>
        <div className="">
           {links?.github && (
                <a
                // prevents the project page link from overriding the github link
                  onClick={(e) => e.stopPropagation()}
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-[var(--project-accent)]/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--project-accent-hover)]"
                >
                  GitHub
                  <FaArrowUpRightFromSquare
                    aria-hidden="true"
                    className="ml-2"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
           {links?.live && (
                <a
                // prevents the project page link from overriding the Live link
                  onClick={(e) => e.stopPropagation()}
                  href={links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-[var(--project-accent)]/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--project-accent-hover)]"
                >
                  Live
                  <FaArrowUpRightFromSquare
                    aria-hidden="true"
                    className="ml-2"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
        </div>
      </ul>
    </section>
  );
}
