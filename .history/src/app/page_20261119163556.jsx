import HomeHero from "./components/HomeHero";
import ProjectCard from "./components/ProjectCard";
export const metadata = {
  title: "Liliana Mendez",
  description: "Home page of Liliana Mendez's portfolio showcasing web development projects, skills, and experience in frontend development, UI/UX design, and responsive web design.",
};

export default function Home() {
 return (<>
  <HomeHero />
  <ProjectGrid/>

</>)
};