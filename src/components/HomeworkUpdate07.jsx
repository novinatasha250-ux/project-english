
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import "../styles/learn/homeworkPacking04.css";
import "../styles/learn/homeworkReport05.css";

// ============================================
// PROJECT 07 — HOMEWORK ACTIVITY 03
// THE PROJECT UPDATE
// ============================================

const corrections = [
  {
    before:
      "Yesterday, our team review the latest technical drawings.",
    error: "review",
    start: "Yesterday, our team ",
    after: " the latest technical drawings.",
    answers: ["reviewed"],
    explanation:
      "Review is a regular verb. Add -ed: reviewed.",
  },
  {
    before:
      "Nikita update drawing P-204 after the client's request.",
    error: "update",
    start: "Nikita ",
    after:
      " drawing P-204 after the client's request.",
    answers: ["updated"],
    explanation:
      "Update ends in -e, so add -d: updated.",
  },
  {
    before:
      "Alexander did checked the engineering calculations.",
    error: "did checked",
    start: "Alexander ",
    after: " the engineering calculations.",
    answers: ["checked"],
    explanation:
      "In a normal positive Past Simple sentence, use checked. We don't need did.",
  },
  {
    before:
      "The client sended us several comments.",
    error: "sended",
    start: "The client ",
    after: " us several comments.",
    answers: ["sent"],
    explanation:
      "Send is irregular: send → sent.",
  },
  {
    before:
      "We didn't received the final approval.",
    error: "didn't received",
    start: "We ",
    after: " the final approval.",
    answers: ["didn't receive", "did not receive"],
    explanation:
      "After didn't, use the base verb: didn't receive.",
  },
  {
    before:
      "Did Oksana sent the updated folder to the client?",
    error: "sent",
    start: "Did Oksana ",
    after: " the updated folder to the client?",
    answers: ["send"],
    explanation:
      "After did, use the base verb: send.",
  },
  {
    before:
      "The engineers find an error in the document list.",
    error: "find",
    start: "The engineers ",
    after: " an error in the document list.",
    answers: ["found"],
    explanation:
      "Find is irregular: find → found.",
  },
  {
    before:
      "We didn't finished all the changes yesterday.",
    error: "didn't finished",
    start: "We ",
    after: " all the changes yesterday.",
    answers: ["didn't finish", "did not finish"],
    explanation:
      "Use didn't + base verb: didn't finish.",
  },
];

function normalize(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/g, "");
}

export default function HomeworkUpdate07() {
  const navigate = useNavigate();

  const studentName =
    sessionStorage.getItem("project07StudentName") || "";

  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [finished, setFinished] = useState(false);

  const total = corrections.length;
  const answeredCount = Object.keys(checked).length;

  const score = corrections.reduce((sum, item, index) => {
    const isCorrect =
      checked[index] &&
      item.answers.some(
        (answer) =>
          normalize(answer) ===
          normalize(answers[index] || "")
      );

    return sum + (isCorrect ? 1 : 0);
  }, 0);

  const allChecked = answeredCount === total;

  function updateAnswer(index, value) {
    if (checked[index]) return;

    setAnswers((previous) => ({
      ...previous,
      [index]: value,
    }));
  }

  function checkAnswer(index) {
    if (!answers[index]?.trim()) return;

    setChecked((previous) => ({
      ...previous,
      [index]: true,
    }));
  }

  function finishActivity() {
    if (!allChecked) return;

    const results = corrections.map((item, index) => ({
      original: item.before,
      answer: answers[index] || "",
      correct: item.answers.some(
        (answer) =>
          normalize(answer) ===
          normalize(answers[index] || "")
      ),
      expected: item.answers[0],
    }));

    sessionStorage.setItem(
      "project07UpdateResult",
      JSON.stringify({
        name: studentName,
        activity: "The Project Update",
        score,
        total,
        answers: results,
        completedAt: new Date().toISOString(),
      })
    );

    setFinished(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function tryAgain() {
    setAnswers({});
    setChecked({});
    setFinished(false);

    sessionStorage.removeItem("project07UpdateResult");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <div className="app">
      <div className="card p04pack-page p05report-page">

        {/* BACK BUTTON */}

        <button
          type="button"
          className="backButton"
          onClick={() =>
            navigate("/project07/homework/comments")
          }
        >
          ← Back
        </button>

        <p className="p04pack-label">
          PROJECT 07 / HOMEWORK / ACTIVITY 03
        </p>

        {/* HERO */}

        <header className="p04pack-hero">
          <div className="p04pack-heroText">

            <span className="p04pack-pill">
              <ClipboardCheck size={16} />
              ENGINEERING PROJECT COMMUNICATION
            </span>

            <h1>
              The Project <span>Update</span>
            </h1>

            <p>
              A colleague prepared a project-update
              email for the manager, but it contains
              Past Simple mistakes. Correct the email
              before the team sends it.
            </p>

            <div className="p04pack-tags">
              <span>8 corrections</span>
              <span>Writing practice</span>
              <span>A2 Grammar</span>
            </div>
          </div>

          <img
            src="/natalia-engineer.png"
            alt="Engineer Natalia helping check the project update"
            className="p04pack-natalia"
          />
        </header>

        {studentName && (
          <div className="p04pack-student">
            <CheckCircle2 size={17} />
            Working as <strong>{studentName}</strong>
          </div>
        )}

        {!finished ? (
          <main className="p04pack-content">

            {/* DOCUMENT INTRODUCTION */}

            <section className="p05report-document">
              <div className="p05report-documentHeader">
                <FileText size={26} />

                <div>
                  <span>INTERNAL PROJECT EMAIL</span>

                  <h2>
                    Design Project Update — Draft 01
                  </h2>

                  <p>Prepared by: Engineering Team</p>
                </div>
              </div>

              <div className="p05report-documentBody">
                <p>
                  <strong>To:</strong> Project Manager
                </p>

                <p>
                  <strong>Subject:</strong> Project Document Update
                </p>

                <p>
                  The team reviewed the design
                  documents and the client's
                  comments yesterday.
                  A colleague prepared the draft
                  below, but it contains eight
                  Past Simple mistakes.
                </p>

                <p>
                  Correct the highlighted expressions
                  before the email is sent.
                </p>
              </div>
            </section>

            {/* PROGRESS */}

            <div className="p04pack-progressHeader">
              <strong>
                Project update correction progress
              </strong>

              <span>
                {answeredCount} / {total} checked
              </span>
            </div>

            <div
              className="p04pack-progressTrack"
              role="progressbar"
              aria-label="Corrections checked"
              aria-valuenow={answeredCount}
              aria-valuemin={0}
              aria-valuemax={total}
            >
              <div
                style={{
                  width: `${(answeredCount / total) * 100}%`,
                }}
              />
            </div>

            {/* CORRECTION CARDS */}

            <section className="p05report-corrections">

              <div className="p05report-sectionHeading">
                <span>YOUR TASK</span>

                <h2>
                  Correct the project update
                </h2>

                <p>
                  Read each sentence.
                  The incorrect expression
                  is highlighted.
                  Type the correct Past Simple form.
                </p>
              </div>

              {corrections.map((item, index) => {
                const isChecked = Boolean(checked[index]);

                const isCorrect = item.answers.some(
                  (answer) =>
                    normalize(answer) ===
                    normalize(answers[index] || "")
                );

                return (
                  <div
                    className="p05report-correctionCard"
                    key={index}
                  >
                    <div className="p05report-cardTop">
                      <span>
                        SENTENCE {index + 1}
                      </span>

                      {isChecked && (
                        <span
                          className={
                            isCorrect
                              ? "p05report-statusCorrect"
                              : "p05report-statusWrong"
                          }
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 size={15} />
                              Correct
                            </>
                          ) : (
                            <>
                              <XCircle size={15} />
                              Review
                            </>
                          )}
                        </span>
                      )}
                    </div>

                    {/* ORIGINAL SENTENCE */}

                    <p className="p05report-original">
                      {item.before.split(item.error)[0]}
                      <mark>{item.error}</mark>
                      {item.before.split(item.error)[1]}
                    </p>

                    {/* STUDENT CORRECTION */}

                    <div className="p05report-answerArea">
                      <label
                        htmlFor={`p07update-answer-${index}`}
                      >
                        Your correction
                      </label>

                      <div className="p05report-sentence">
                        <span>{item.start}</span>

                        <input
                          id={`p07update-answer-${index}`}
                          type="text"
                          value={answers[index] || ""}
                          placeholder="Type the correct form"
                          disabled={isChecked}
                          onChange={(event) =>
                            updateAnswer(
                              index,
                              event.target.value
                            )
                          }
                          onKeyDown={(event) => {
                            if (event.key === "Enter") {
                              checkAnswer(index);
                            }
                          }}
                        />

                        <span>{item.after}</span>
                      </div>
                    </div>

                    {/* CHECK / FEEDBACK */}

                    {!isChecked ? (
                      <button
                        type="button"
                        className="p05report-checkButton"
                        disabled={!answers[index]?.trim()}
                        onClick={() => checkAnswer(index)}
                      >
                        Check correction
                      </button>
                    ) : (
                      <div
                        className={`p05report-feedback ${
                          isCorrect
                            ? "p05report-feedbackCorrect"
                            : "p05report-feedbackWrong"
                        }`}
                        role="status"
                      >
                        <img
                          src={
                            isCorrect
                              ? "/natalia-correct.png"
                              : "/natalia-wrong.png"
                          }
                          alt="Natalia giving feedback"
                        />

                        <div>
                          <strong>
                            {isCorrect
                              ? "Correct!"
                              : "Not quite!"}
                          </strong>

                          {!isCorrect && (
                            <p>
                              Correct answer:{" "}
                              <b>{item.answers[0]}</b>
                            </p>
                          )}

                          <p>{item.explanation}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </section>

            {/* FINISH */}

            <div className="p04pack-bottom">
              <h2>
                {allChecked
                  ? "The project update has been reviewed!"
                  : "Let's improve the project update!"}
              </h2>

              <p>
                {allChecked
                  ? "You've reviewed all eight sentences."
                  : "Check all eight corrections to finish."}
              </p>

              <PrimaryButton
                disabled={!allChecked}
                onClick={finishActivity}
              >
                Finish Activity
                <ArrowRight size={18} />
              </PrimaryButton>
            </div>
          </main>
        ) : (
          /* COMPLETION SCREEN */

          <main className="p04pack-result">
            <img
              src="/natalia-engineer.png"
              alt="Engineer Natalia"
              className="p05report-completionNatalia"
            />

            <div className="p04pack-resultIcon">
              <Sparkles size={32} />
            </div>

            <h2>Activity 03 complete!</h2>

            <p>
              Great work
              {studentName ? `, ${studentName}` : ""}!
              You've reviewed the project-update
              email and corrected its grammar.
            </p>

            <div className="p04pack-score">
              {score} <span>/ {total}</span>
            </div>

            <p>
              {score === total
                ? "Excellent! All eight corrections were accurate."
                : "Good effort! Review the corrections and keep practising."}
            </p>

            <div className="p04pack-resultActions">
              <button
                type="button"
                className="p04pack-retry"
                onClick={tryAgain}
              >
                <RotateCcw size={18} />
                Try Again
              </button>

              <PrimaryButton
                onClick={() =>
                  navigate("/project07/homework/final")
                }
              >
                Final Project Update
                <ArrowRight size={18} />
              </PrimaryButton>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
