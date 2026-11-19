import ProjectCard from "./ProjectCard";
export default function ProjectGrid({projectCard}) {
    return (
        <div className="">
            <h4>Selected Works</h4>
            <h2>Built Projects</h2>
            <hr style="border: none; border-top: 2px solid color-dark-grey; margin: 16px 0;" />
            <div className="">
                {projectCard.map((project) => (
                <p key={project}>{project}</p>
                ))}
            </div>
        </div>
    )
};