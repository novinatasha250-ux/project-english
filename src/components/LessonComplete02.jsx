
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import PrimaryButton from "./ui/PrimaryButton";
import { markProjectPartComplete } from "../utils/projectProgress";

import "../styles/learn/completion.css";

export default function LessonComplete02() {
  const navigate = useNavigate();
  const location = useLocation();

  const total = 5;

  // ============================================
  // PROJECT 02 — QUIZ RESULT
  // ============================================

  const rawScore = Number(location.state?.score);

  const hasResult =
    location.state?.score !== undefined &&
    location.state?.score !== null &&
    Number.isFinite(rawScore);

  const score = hasResult
    ? Math.max(0, Math.min(total, Math.floor(rawScore)))
    : 0;

  // ============================================
  // PROJECT 02 — SAVE LESSON COMPLETION
  // ============================================

  useEffect(() => {
    if (hasResult) {
      markProjectPartComplete(2, "lesson");
    }
  }, [hasResult]);

  // ============================================
  // RESULT MESSAGE
  // ============================================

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

        {/* PROJECT LABEL */}

        <p className="projectLabel">
          Project 02
        </p>

        {/* LESSON HEADING */}

        <h1 className="lessonTitle">
          Lesson Complete
        </h1>

        <p className="lessonSubtitle">
          Place
        </p>

        {/* LESSON PROGRESS */}

        <div className="lessonProgress">
          <span className="activeDot"></span>
          <span className="activeDot"></span>
          <span className="activeDot"></span>
        </div>

        {/* COMPLETION CARD */}

        <div className="lessonCompleteCard">

          <img
            src="/natalia-homework.png"
            alt="Natalia"
            className="completionNatalia"
          />

          <div className="lessonScore">

            <div className="lessonStars">
              {"★".repeat(score)}
              {"☆".repeat(total - score)}
            </div>

            <div className="lessonFraction">
              {score} / {total}
            </div>

          </div>

          <h2 className="completeTitle">
            {message}
          </h2>

          <p className="completeText">
            {hasResult
              ? "You successfully completed today's lesson."
              : "Complete the practice quiz to record your lesson progress."}
          </p>

          {/* COMPLETED ACTIVITIES */}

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

          {/* HOMEWORK INTRODUCTION */}

          <div className="homeworkMessage">

            <h3>
              Ready for your homework?
            </h3>

            <p>
              Practise AT, ON and IN with office locations,
              messages, emails and meeting schedules.
              You'll also review prepositions of time!
            </p>

          </div>

          {/* HOMEWORK BUTTON */}

          <PrimaryButton
            onClick={() => navigate("/project02/homework")}
          >
            Start Homework →
          </PrimaryButton>

        </div>

      </div>
    </div>
  );
}
