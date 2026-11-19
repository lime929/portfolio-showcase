import projects from "../data/projects.json";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return (
    <div>
      <h4>Selected Works</h4>
      <h2>Built Projects</h2>
      <hr className="my-4 border-t-2 border-dark-grey" />
      <div className="grid grid-cols-2 gap-4 rounded-2xl">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}

      </div>
    </div>
  );
}