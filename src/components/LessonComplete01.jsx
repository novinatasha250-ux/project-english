
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import PrimaryButton from "./ui/PrimaryButton";
import { markProjectPartComplete } from "../utils/projectProgress";

import "../styles/learn/completion.css";

export default function LessonComplete01() {
  const navigate = useNavigate();
  const location = useLocation();

  const rawScore = Number(location.state?.score);

  const hasResult =
    location.state?.score !== undefined &&
    location.state?.score !== null &&
    Number.isFinite(rawScore);

  const score = hasResult
    ? Math.max(0, Math.min(5, Math.floor(rawScore)))
    : 0;

  useEffect(() => {
    if (hasResult) {
      markProjectPartComplete(1, "lesson");
    }
  }, [hasResult]);

  let message = "Keep practising!";

  if (score === 5) {
    message = "Outstanding work!";
  } else if (score >= 4) {
    message = "Fantastic work!";
  } else if (score >= 3) {
    message = "Nice work!";
  }

  return (
    <div className="app">
      <div className="card">

        <p className="projectLabel">
          Project 01
        </p>

        <h1 className="lessonTitle">
          Lesson Complete
        </h1>

        <p className="lessonSubtitle">
          Time
        </p>

        <div className="lessonProgress">
          <span className="activeDot"></span>
          <span className="activeDot"></span>
          <span className="activeDot"></span>
        </div>

        <div className="lessonCompleteCard">

          <img
            src="/natalia-homework.png"
            alt="Natalia"
            className="completionNatalia"
          />

          <div className="lessonScore">

            <div className="lessonStars">
              {"★".repeat(score)}
              {"☆".repeat(5 - score)}
            </div>

            <div className="lessonFraction">
              {score} / 5
            </div>

          </div>

          <h2 className="completeTitle">
            {message}
          </h2>

          <p className="completeText">
            {hasResult
              ? "You successfully completed today's lesson."
              : "Complete the practice activity to record your lesson progress."}
          </p>

          {hasResult && (
            <div className="completeChecklist">

              <div className="checkItem">
                <span className="checkIcon">✓</span>
                <span>Grammar</span>
              </div>

              <div className="checkItem">
                <span className="checkIcon">✓</span>
                <span>Examples</span>
              </div>

              <div className="checkItem">
                <span className="checkIcon">✓</span>
                <span>Practice</span>
              </div>

            </div>
          )}

          <div className="homeworkMessage">

            <h3>
              Ready for one more step?
            </h3>

            <p>
              Let's practice everything you learned with today's homework.
            </p>

          </div>

          <PrimaryButton
            onClick={() => navigate("/project01/homework")}
          >
            Start Homework →
          </PrimaryButton>

        </div>

      </div>
    </div>
  );
}
