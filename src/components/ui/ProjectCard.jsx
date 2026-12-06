
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock3, CheckCircle2 } from "lucide-react";

import {
  getProjectProgress,
  subscribeToProgress,
} from "../../utils/projectProgress";

import "../../styles/project-card.css";
import PrimaryButton from "./PrimaryButton";

export default function ProjectCard() {
  const navigate = useNavigate();

  const [progress, setProgress] = useState(() =>
    getProjectProgress(1)
  );

  useEffect(() => {
    return subscribeToProgress(() => {
      setProgress(getProjectProgress(1));
    });
  }, []);

  const completedSteps =
    Number(progress.lesson) + Number(progress.homework);

  const progressPercentage = (completedSteps / 2) * 100;

  const buttonText = progress.completed
    ? "Review Project"
    : completedSteps > 0
      ? "Continue Project"
      : "Start Project";

  return (
    <div className="projectCard">

      <div className="projectNumber">
        Project 01
      </div>

      <div className="homeProjectIcon">
        <Clock3 size={32} strokeWidth={1.8} />
      </div>

      <h3>Time</h3>

      <p className="projectInfo">
        A2 • 15 min
      </p>

      <div className="project08Progress">

        <div
          className="project08ProgressTrack"
          role="progressbar"
          aria-label="Project 01 completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercentage}
        >
          <div
            className="project08ProgressFill"
            style={{
              width: `${progressPercentage}%`,
            }}
          />
        </div>

        <span className="project08ProgressText">
          {progress.completed ? (
            <>
              <CheckCircle2 size={15} />
              Completed
            </>
          ) : completedSteps === 1 ? (
            "1 of 2 steps completed"
          ) : (
            "Not started"
          )}
        </span>

      </div>

      <PrimaryButton
        onClick={() => navigate("/project01")}
      >
        {buttonText}
      </PrimaryButton>

    </div>
  );
}
