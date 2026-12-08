import HomeHero from "./components/HomeHero";
import ProjectGrid from "./components/ProjectGrid";
import "./cursor.js";
export const metadata = {
  title: "Liliana Mendez",
  description:
    "Home page of Liliana Mendez's portfolio showcasing web development projects, skills, and experience in frontend development, UI/UX design, and responsive web design.",
};

export default function Home() {
  return (
    <>
    <div className="cursor">
      <p>See more!</p>
    </div>
      <HomeHero />
      <ProjectGrid />
    </>
  );
}
