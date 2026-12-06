
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Plane,
  CheckCircle2,
} from "lucide-react";

import {
  getProjectProgress,
  subscribeToProgress,
} from "../../utils/projectProgress";

import "../../styles/project-card.css";
import PrimaryButton from "./PrimaryButton";

export default function ProjectCard04() {
  const navigate = useNavigate();

  // ============================================
  // PROJECT 04 — PROGRESS TRACKING
  // ============================================

  const [progress, setProgress] = useState(() =>
    getProjectProgress(4)
  );

  useEffect(() => {
    return subscribeToProgress(() => {
      setProgress(getProjectProgress(4));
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
        Project 04
      </div>

      <div className="homeProjectIcon">
        <Plane size={32} strokeWidth={1.8} />
      </div>

      <h3>Countable &amp; Uncountable</h3>

      <p className="projectInfo">
        Mission Shanghai • A2 • 25 min
      </p>

      {/* PROGRESS TRACKER */}

      <div className="project08Progress">
        <div
          className="project08ProgressTrack"
          role="progressbar"
          aria-label="Project 04 completion"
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

      {/* PROJECT BUTTON */}

      <PrimaryButton
        onClick={() => navigate("/project04")}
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
