import projects from "../data/projects.json";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return (
    <div>
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--project-accent-text)]">Selected Works</h4>
      <h2 className="">Built Projects</h2>
      <hr className="my-4 border-t-2 border-dark-grey" />
      <div className="grid grid-cols-2 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}

      </div>
    </div>
  );
}