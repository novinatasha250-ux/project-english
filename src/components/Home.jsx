
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

import Hero from "./Hero";
import ProjectCard from "./ui/ProjectCard";
import UpcomingCard from "./ui/UpcomingCard";
import ComingSoonCard from "./ui/ComingSoonCard";
import ProjectCard04 from "./ui/ProjectCard04";
import ProjectCard05 from "./ui/ProjectCard05";
import ProjectCard06 from "./ui/ProjectCard06";
import ProjectCard07 from "./ui/ProjectCard07";
import ProjectCard08 from "./ui/ProjectCard08";

import {
  getCompletedProjectCount,
  subscribeToProgress,
} from "../utils/projectProgress";

import "../styles/home.css";

const TOTAL_PROJECTS = 8;

export default function Home() {
  const [completedProjects, setCompletedProjects] = useState(
    () => getCompletedProjectCount(TOTAL_PROJECTS)
  );

  useEffect(() => {
    return subscribeToProgress(() => {
      setCompletedProjects(
        getCompletedProjectCount(TOTAL_PROJECTS)
      );
    });
  }, []);

  const percentage = Math.round(
    (completedProjects / TOTAL_PROJECTS) * 100
  );

  const progressMessage =
    completedProjects === TOTAL_PROJECTS
      ? "Amazing! You've completed every project!"
      : completedProjects === 0
        ? "Your learning journey starts here."
        : completedProjects >= 4
          ? "You're more than halfway there!"
          : "You're making progress! Keep going.";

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

          {/* Overall learning progress */}

          <div className="overallProgress">

            <div className="overallProgressHeader">

              <div className="overallProgressHeading">
                <span className="overallProgressIcon">
                  <CheckCircle2
                    size={22}
                    strokeWidth={1.8}
                  />
                </span>

                <div>
                  <h3>Your learning progress</h3>
                  <p>
                    Keep going! Every project counts.
                  </p>
                </div>
              </div>

              <div className="overallProgressCount">
                <strong>
                  {completedProjects} / {TOTAL_PROJECTS}
                </strong>
                <span>projects completed</span>
              </div>

            </div>

            <div
              className="overallProgressTrack"
              role="progressbar"
              aria-label="Overall learning progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percentage}
            >
              <div
                className="overallProgressFill"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <div className="overallProgressFooter">
              <span>{progressMessage}</span>
              <span>{percentage}%</span>
            </div>

          </div>

          {/* Existing project cards */}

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
