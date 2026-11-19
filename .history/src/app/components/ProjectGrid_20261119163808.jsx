import projects from "../data/projects.json";
import ProjectCard from "./ProjectCard";
export default function ProjectGrid() {
    return (
        <div className="">
            <h4>Selected Works</h4>
            <h2>Built Projects</h2>
            <hr style="border: none; border-top: 2px solid color-dark-grey; margin: 16px 0;" />
            <div className="">
               <ProjectCard project={projects[0]} />
            </div>
        </div>
    )
};