import Image from "next/image";
export default function ProjectCard({project}) {
    const {
    theme,
    image,
    alt,
    title,
    tagline,
    techologies,
  } = project;
    return (
        <section 
     style={{
        "--project-accent": theme.accent,
        "--project-accent-hover": theme.accentHover,
        "--project-accent-text": theme.accentText,
        "--project-on-accent": theme.onAccent,
      }}
        className="bg-white">
        {image && (
            <Image
              src={image}
              alt={alt}
              width={1200}
              height={600}
              priority
              className="h-auto w-full max-w-[40rem]"
              />
      )}
            <h2 className="max-w-4xl break-words text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-7xl lg:text-8xl">
            {title}
          </h2>
        <h4>{tagline}</h4>
        <p>{techologies}</p>

        </section>
    )
}