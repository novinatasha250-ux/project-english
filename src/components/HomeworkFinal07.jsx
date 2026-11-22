
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Lightbulb,
  Save,
  Send,
  Sparkles,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import "../styles/learn/homeworkPacking04.css";
import "../styles/learn/homeworkRecommendation05.css";

// ============================================
// PROJECT 07 — FINAL WRITING
// THE PROJECT UPDATE
// ============================================

// Existing Google Apps Script endpoint.
// Project 07 submissions are distinguished
// by the project field.

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwEHJ_Ned3ZRvj8LdPILREkmszw8kWyOcQjTknfdYmcgsSIqXamOvnscstFv_q_POaG/exec";

const DRAFT_KEY = "project07FinalDraft";
const RESULT_KEY = "project07FinalResult";
const SUBMITTED_KEY = "project07Submitted";

const checklistItems = [
  {
    id: "completed",
    label: "I explained what our team completed yesterday.",
  },
  {
    id: "problem",
    label: "I described the problem with drawing P-204.",
  },
  {
    id: "client",
    label: "I mentioned the client's comments.",
  },
  {
    id: "grammar",
    label: "I checked my Past Simple verbs.",
  },
  {
    id: "next",
    label: "I explained what the team needs to do next.",
  },
];

// ============================================
// HELPERS
// ============================================

function readJSON(key) {
  try {
    return JSON.parse(
      sessionStorage.getItem(key) || "null"
    );
  } catch {
    return null;
  }
}

function countWords(text) {
  const trimmed = text.trim();

  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function scoreText(result) {
  if (
    !result ||
    typeof result.score !== "number" ||
    typeof result.total !== "number"
  ) {
    return "Not recorded";
  }

  return `${result.score} / ${result.total}`;
}

// ============================================
// COMPONENT
// ============================================

export default function HomeworkFinal07() {
  const navigate = useNavigate();

  const studentName =
    sessionStorage
      .getItem("project07StudentName")
      ?.trim() || "";

  const [initialDraft] = useState(
    () => readJSON(DRAFT_KEY)
  );

  const [writing, setWriting] = useState(
    initialDraft?.writing || ""
  );

  const [checklist, setChecklist] = useState(
    initialDraft?.checklist || {}
  );

  const [showTips, setShowTips] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Previous activity results

  const drawings = readJSON("project07DrawingsResult");
  const comments = readJSON("project07CommentsResult");
  const update = readJSON("project07UpdateResult");

  const wordCount = countWords(writing);

  const allChecked = checklistItems.every(
    (item) => Boolean(checklist[item.id])
  );

  // No word limit.
  // Students only need to write something
  // and complete the checklist.

  const canSubmit =
    Boolean(studentName) &&
    Boolean(writing.trim()) &&
    allChecked &&
    !submitting;

  // ============================================
  // REDIRECT IF ALREADY SUBMITTED
  // ============================================

  useEffect(() => {
    if (
      sessionStorage.getItem(SUBMITTED_KEY) === "true"
    ) {
      navigate("/project07/homework/complete", {
        replace: true,
      });
    }
  }, [navigate]);

  // ============================================
  // AUTO-SAVE DRAFT
  // ============================================

  useEffect(() => {
    if (
      sessionStorage.getItem(SUBMITTED_KEY) === "true"
    ) {
      return;
    }

    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({
        writing,
        checklist,
      })
    );
  }, [writing, checklist]);

  function saveDraft() {
    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({
        writing,
        checklist,
      })
    );

    setSavedNotice(true);
  }

  // ============================================
  // SUBMIT HOMEWORK
  // ============================================

  async function submitHomework() {
    if (!canSubmit || submitting) return;

    setSubmitting(true);
    setError("");

    const finalWriting = writing.trim();

    const data = {
      student: studentName,
      project: "Project 07",

      q1:
        `The Missing Drawing: ${scoreText(drawings)}`,

      q2:
        `The Client's Comments: ${scoreText(comments)}`,

      q3:
        `The Project Update: ${scoreText(update)}`,

      writing: finalWriting,

      // Compatibility with the existing
      // Google Apps Script endpoint.
      email: finalWriting,
    };

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(data),
      });

      // no-cors means we cannot verify that
      // Google Sheets saved the submission.

      sessionStorage.setItem(
        RESULT_KEY,
        JSON.stringify({
          name: studentName,
          activity: "Final Project Update",
          writing: finalWriting,
          wordCount,
          completedAt: new Date().toISOString(),
          submissionStatus: "request-sent-unverified",
        })
      );

      sessionStorage.setItem(
        SUBMITTED_KEY,
        "true"
      );

      sessionStorage.removeItem(DRAFT_KEY);

      navigate("/project07/homework/complete", {
        replace: true,
      });
    } catch (err) {
      console.error(
        "Project 07 submission error:",
        err
      );

      setError(
        "We couldn't send your homework request. " +
        "Please check your internet connection " +
        "and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="app">
      <div className="card p04pack-page p05rec-page">

        {/* BACK BUTTON */}

        <button
          type="button"
          className="backButton"
          onClick={() =>
            navigate("/project07/homework/update")
          }
        >
          ← Back
        </button>

        <p className="p04pack-label">
          PROJECT 07 / HOMEWORK / FINAL WRITING
        </p>

        {/* HERO */}

        <header className="p04pack-hero">
          <div className="p04pack-heroText">
            <span className="p04pack-pill">
              <Sparkles size={16} />
              FINAL ENGINEERING MISSION
            </span>

            <h1>
              Your Project <span>Update</span>
            </h1>

            <p>
              Your project manager needs an update.
              Write an email about yesterday's
              engineering work, the missing drawing,
              and the client's comments.
            </p>

            <div className="p04pack-tags">
              <span>Final mission</span>
              <span>Past Simple</span>
              <span>Workplace writing</span>
            </div>
          </div>

          <img
            src="/natalia-engineer.png"
            alt="Engineer Natalia"
            className="p04pack-natalia"
          />
        </header>

        {/* STUDENT */}

        {studentName && (
          <div className="p04pack-student">
            <CheckCircle2 size={17} />
            Working as <strong>{studentName}</strong>
          </div>
        )}

        <main className="p04pack-content">

          {/* MANAGER MESSAGE */}

          <section className="p05rec-brief">
            <div className="p05rec-sectionTitle">
              <ClipboardCheck size={23} />

              <div>
                <h2>Your mission</h2>
                <p>
                  Read the manager's instructions.
                </p>
              </div>
            </div>

            <div className="p05rec-managerMessage">
              <span>
                MESSAGE FROM THE PROJECT MANAGER
              </span>

              <p>
                Yesterday, our engineering team
                worked on technical drawings and
                responded to the client's comments.
              </p>

              <p>
                However, drawing{" "}
                <strong>P-204</strong> was missing
                from the folder received by the client.
              </p>

              <p>
                Please write an email explaining
                what the team completed, what went
                wrong, and what we need to do next.
              </p>

              <p className="p05rec-managerSignature">
                — Project Manager
              </p>
            </div>
          </section>

          {/* PROJECT NOTES */}

          <section className="p05rec-specifications">
            <div className="p05rec-sectionTitle">
              <FileText size={23} />

              <div>
                <h2>Review the project notes</h2>
                <p>
                  Use these details to write your email.
                </p>
              </div>
            </div>

            <div className="p05rec-tips">
              <strong>Yesterday's project work</strong>

              <ul>
                <li>
                  Oksana checked the pressure calculation.
                </li>

                <li>
                  Alexander changed the equipment layout.
                </li>

                <li>
                  Nikita updated drawing P-204.
                </li>

                <li>
                  The team prepared the client folder.
                </li>

                <li>
                  The client received the folder,
                  but drawing P-204 was missing.
                </li>

                <li>
                  The team found the problem and
                  still needs to send the missing drawing.
                </li>
              </ul>
            </div>
          </section>

          {/* STEP 1 — WRITING */}

          <section className="p05rec-writingSection">
            <div className="p05rec-sectionTitle">
              <FileText size={23} />

              <div>
                <h2>
                  Step 1 · Write your email
                </h2>

                <p>
                  Write an email to your project
                  manager. Use the Past Simple to
                  describe yesterday's work.
                </p>
              </div>
            </div>

            {/* WRITING SUPPORT */}

            <button
              type="button"
              className="p05rec-tipsToggle"
              onClick={() =>
                setShowTips((previous) => !previous)
              }
              aria-expanded={showTips}
            >
              <Lightbulb size={18} />

              {showTips
                ? "Hide writing support"
                : "Show writing support"}
            </button>

            {showTips && (
              <div className="p05rec-tips">
                <strong>
                  Useful expressions
                </strong>

                <ul>
                  <li>Dear Project Manager,</li>
                  <li>Yesterday, our team ...</li>
                  <li>We checked / updated / changed ...</li>
                  <li>The client asked us to ...</li>
                  <li>Unfortunately, ... was missing.</li>
                  <li>We found the problem when ...</li>
                  <li>We need to ... next.</li>
                  <li>Best regards, ...</li>
                </ul>

                <p>
                  Remember: use the Past Simple for
                  completed actions. Use present forms
                  to explain what the team needs
                  to do next.
                </p>
              </div>
            )}

            {/* TEXTAREA */}

            <label
              className="p05rec-fieldLabel"
              htmlFor="p07final-writing"
            >
              Your email to the project manager
            </label>

            <textarea
              id="p07final-writing"
              className="p05rec-textarea"
              value={writing}
              onChange={(event) => {
                setWriting(event.target.value);
                setSavedNotice(false);
                setError("");
              }}
              placeholder={
                "Dear Project Manager,\n\n" +
                "Yesterday, our team...\n\n" +
                "Best regards,\n" +
                (studentName || "Your name")
              }
              rows={11}
            />

            {/* WORD COUNTER — INFORMATION ONLY */}

            <div className="p05rec-writingStats">
              <div className="p05rec-stat">
                <strong>{wordCount}</strong>
                <span>Words written</span>
              </div>
            </div>

            <p className="p05rec-checkNote">
              There is no word limit. Focus on
              explaining the project clearly
              and using the Past Simple correctly.
            </p>
          </section>

          {/* STEP 2 — SELF-REVIEW */}

          <section className="p05rec-review">
            <div className="p05rec-sectionTitle">
              <CheckCircle2 size={23} />

              <div>
                <h2>
                  Step 2 · Check your work
                </h2>

                <p>
                  Review your email before submitting.
                </p>
              </div>
            </div>

            <div className="p05rec-checklist">
              {checklistItems.map((item) => (
                <label
                  key={item.id}
                  className="p05rec-checklistItem"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(
                      checklist[item.id]
                    )}
                    onChange={(event) => {
                      setChecklist((previous) => ({
                        ...previous,
                        [item.id]:
                          event.target.checked,
                      }));

                      setSavedNotice(false);
                    }}
                  />

                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </section>

          {/* SAVE DRAFT */}

          <div className="p05rec-actions">
            <button
              type="button"
              className="p05rec-saveButton"
              onClick={saveDraft}
            >
              <Save size={18} />
              Save Draft
            </button>

            {savedNotice && (
              <span className="p05rec-savedNotice">
                <CheckCircle2 size={16} />
                Saved in this browser session
              </span>
            )}
          </div>

          {/* VALIDATION */}

          {error && (
            <div
              className="p05rec-error"
              role="alert"
            >
              {error}
            </div>
          )}

          {!studentName && (
            <p
              className="p05rec-error"
              role="alert"
            >
              Your name is missing. Return to
              the homework introduction and
              enter your name.
            </p>
          )}

          {/* SUBMIT */}

          <div className="p04pack-bottom">
            <h2>
              Ready to send your project update?
            </h2>

            <p>
              Your email and activity scores will
              be sent to Natalia.
            </p>

            <PrimaryButton
              disabled={!canSubmit}
              onClick={submitHomework}
            >
              {submitting
                ? "Submitting..."
                : "Submit Homework"}

              {!submitting && (
                <Send size={18} />
              )}
            </PrimaryButton>

            {!canSubmit && !submitting && (
              <p className="p05rec-checkNote">
                To submit, enter your name,
                write your email, and complete
                the self-review checklist.
              </p>
            )}

            {submitting && (
              <p
                className="p05rec-checkNote"
                role="status"
              >
                Sending your homework request...
              </p>
            )}
          </div>

        </main>
      </div>
    </div>
  );
}
