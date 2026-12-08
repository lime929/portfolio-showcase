'use client';
import projects from "../data/projects.json";
import Link from "next/link";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return (
    <div id="projects">
      <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-darkest-purple ml-8 mb-4">
        Selected Works
      </h4>
      <h2 className="scale-y-120 text-xl font-one tracking-widest text-dark-grey sm:text-2xl lg:text-3xl ml-8">
        Built Projects
      </h2>
      <hr className="my-4 border-t-2 border-darkest-purple" />
      <div className="grid grid-cols-2 gap-4 p-6">
        {projects.map((project) => (
          // links to project page for each project card
          <Link
            key={project.slug}
            href={project.redirect}
            className="block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-darkest-purple"
          >
            <ProjectCard project={project} />
          </Link>
        ))}
      </div>
    </div>
  );
}
