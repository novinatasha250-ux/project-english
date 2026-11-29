
import Hero from "./Hero";
import ProjectCard from "./ui/ProjectCard";
import UpcomingCard from "./ui/UpcomingCard";
import ComingSoonCard from "./ui/ComingSoonCard";
import ProjectCard04 from "./ui/ProjectCard04";
import ProjectCard05 from "./ui/ProjectCard05";
import ProjectCard06 from "./ui/ProjectCard06";
import ProjectCard07 from "./ui/ProjectCard07";
import ProjectCard08 from "./ui/ProjectCard08";

import "../styles/home.css";

export default function Home() {
  return (
    <main className="app homePage">
      <div className="card homePageInner">
        <Hero />

        <section className="homeProjects">
          <div className="homeProjectsHeading">
            <span className="homeEyebrow">
              YOUR LEARNING JOURNEY
            </span>

            <h2>Choose your next project</h2>

            <p>
              Small steps. Real English. Everyday progress.
            </p>
          </div>

          <div className="homeProjectsGrid">
            <ProjectCard />
            <UpcomingCard />
            <ComingSoonCard />
            <ProjectCard04 />
            <ProjectCard05 />
            <ProjectCard06 />
            <ProjectCard07 />
            <ProjectCard08 />
          </div>
        </section>
      </div>
    </main>
  );
}
