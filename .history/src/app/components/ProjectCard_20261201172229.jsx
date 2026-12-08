import Image from "next/image";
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
        {technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-full border border-[var(--project-accent)]/20 bg-[var(--project-accent)]/[0.07] px-4 py-2 text-xs text-[var(--project-accent-text)] hover: bg-[var(--project-accent)]/[0.16] hover:text-[var(--project-accent-text)] transition-colors hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--project-accent-hover)] ease-in-out duration-300"
          >
            {technology}
          </li>
        ))}
      </ul>
    </section>
  );
}

// to do
// 1. make it so technologies bubbles fit to one line
// 2. change imgs
// 3. smoother hover effects
// 4. smaller screens styling
// 5. custom cursor
// 6. smaller cards?
// 7. add live & github link as icons next to tagline
// 8. add link to "interested? take a look" to scroll down to projects section
// 9. add link to project page for each project card
