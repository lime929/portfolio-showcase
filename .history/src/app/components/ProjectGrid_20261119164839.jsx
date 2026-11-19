import projects from "../data/projects.json";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return (
    <div>
      <h4>Selected Works</h4>
      <h2>Built Projects</h2>
      <hr className="flex flex-col gap-4 my-4 border-t-2 border-dark-grey" />
      <div>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}