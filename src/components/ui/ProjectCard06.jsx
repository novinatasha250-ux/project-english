
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Trophy,
  CheckCircle2,
} from "lucide-react";

import {
  getProjectProgress,
  subscribeToProgress,
} from "../../utils/projectProgress";

import "../../styles/project-card.css";
import PrimaryButton from "./PrimaryButton";

export default function ProjectCard06() {
  const navigate = useNavigate();

  const [progress, setProgress] = useState(() =>
    getProjectProgress(6)
  );

  useEffect(() => {
    return subscribeToProgress(() => {
      setProgress(getProjectProgress(6));
    });
  }, []);

  const completedSteps =
    Number(progress.lesson) +
    Number(progress.homework);

  const progressPercentage =
    (completedSteps / 2) * 100;

  return (
    <div className="projectCard">
      <div className="projectNumber">
        Project 06
      </div>

      <div className="homeProjectIcon">
        <Trophy
          size={32}
          strokeWidth={1.8}
        />
      </div>

      <h3>Superlatives</h3>

      <p className="projectInfo">
        Choose the Best Equipment • A2 • 25 min
      </p>

      {/* PROGRESS TRACKER */}

      <div className="project08Progress">
        <div
          className="project08ProgressTrack"
          role="progressbar"
          aria-label="Project 06 completion"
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
        onClick={() => navigate("/project06")}
      >
        {progress.completed
          ? "Review Project"
          : completedSteps > 0
            ? "Continue Project"
            : "Start Project"}
      </PrimaryButton>
    </div>
  );
}
