
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileText,
  Lightbulb,
  RotateCcw,
  Save,
  Sparkles,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import "../styles/learn/homeworkDashboard08.css";

// ============================================
// PROJECT 08 — HOMEWORK ACTIVITY 03
// THE WEEKLY UPDATE — FINAL SUBMISSION
// ============================================

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwEHJ_Ned3ZRvj8LdPILREkmszw8kWyOcQjTknfdYmcgsSIqXamOvnscstFv_q_POaG/exec";

const DRAFT_KEY = "project08WeeklyUpdateDraft";
const SUBMITTED_KEY = "project08Submitted";

const COMPLETE_ROUTE = "/project08/homework/complete";

const completedTasks = [
  "Oksana reviewed the technical drawings.",
  "Alexander finished the engineering calculations.",
  "Nikita uploaded the revised drawings.",
  "Oksana updated the drawing list.",
  "The client approved the revised design.",
];

const unfinishedTasks = [
  "The final report is not ready.",
  "The final project documents have not been sent.",
];

const usefulPhrases = [
  "We have already...",
  "We have just...",
  "We haven't ... yet.",
  "Oksana has...",
  "Alexander has...",
  "Nikita has...",
];

function readStoredResult(key) {
  try {
    const value = sessionStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export default function HomeworkUpdate08() {
  const navigate = useNavigate();

  const studentName =
    sessionStorage.getItem("project08StudentName") || "";

  const [writing, setWriting] = useState(
    () => sessionStorage.getItem(DRAFT_KEY) || ""
  );

  const [submitting, setSubmitting] = useState(false);

  const [submissionError, setSubmissionError] =
    useState("");

  const [submitted, setSubmitted] = useState(
    () =>
      sessionStorage.getItem(SUBMITTED_KEY) === "true"
  );

  // ============================================
  // AUTOMATIC REDIRECTION
  // ============================================

  // If a student has already submitted homework,
  // redirect them to the completion page.
  // This also fixes previously submitted tests.

  useEffect(() => {
    if (submitted) {
      navigate(COMPLETE_ROUTE, {
        replace: true,
      });
    }
  }, [submitted, navigate]);

  // ============================================
  // SAVE DRAFT AUTOMATICALLY
  // ============================================

  useEffect(() => {
    if (!submitted) {
      sessionStorage.setItem(DRAFT_KEY, writing);
    }
  }, [writing, submitted]);

  const hasWriting = writing.trim().length > 0;

  const wordCount = hasWriting
    ? writing.trim().split(/\s+/).length
    : 0;

  // ============================================
  // CLEAR DRAFT
  // ============================================

  function clearDraft() {
    if (submitting || submitted) return;

    const confirmed = window.confirm(
      "Clear your writing and start again?"
    );

    if (!confirmed) return;

    setWriting("");
    setSubmissionError("");

    sessionStorage.removeItem(DRAFT_KEY);
    sessionStorage.removeItem(
      "project08WritingResult"
    );
  }

  // ============================================
  // SUBMIT HOMEWORK TO GOOGLE SHEETS
  // ============================================

  async function submitHomework() {
    if (!hasWriting || submitting || submitted) {
      return;
    }

    // Check student name.

    if (!studentName.trim()) {
      setSubmissionError(
        "Your name is missing. Please return to the homework introduction and enter your name."
      );
      return;
    }

    // Get results from Activities 01 and 02.

    const progress = readStoredResult(
      "project08ProgressResult"
    );

    const conversation = readStoredResult(
      "project08ConversationResult"
    );

    if (!progress || !conversation) {
      setSubmissionError(
        "Please complete Activities 01 and 02 before submitting your homework."
      );
      return;
    }

    const finalWriting = writing.trim();

    // Prepare submission data.
    // Keep the existing Apps Script field structure.

    const data = {
      student: studentName.trim(),

      project: "Project 08",

      q1: `What's Been Done?: ${progress.score}/${progress.total}`,

      q2: `Have You Finished Yet?: ${conversation.score}/${conversation.total}`,

      q3: "The Weekly Update — completed",

      writing: finalWriting,

      email: finalWriting,
    };

    setSubmitting(true);
    setSubmissionError("");

    try {
      // Send homework to Google Sheets.

      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(data),
      });

      // Save the final writing locally.

      sessionStorage.setItem(
        DRAFT_KEY,
        finalWriting
      );

      sessionStorage.setItem(
        "project08WritingResult",
        JSON.stringify({
          name: studentName.trim(),
          activity: "The Weekly Update",
          writing: finalWriting,
          completedAt: new Date().toISOString(),
        })
      );

      // Mark the homework as submitted.

      sessionStorage.setItem(
        SUBMITTED_KEY,
        "true"
      );

      setSubmitted(true);

      // ========================================
      // GO DIRECTLY TO HOMEWORK COMPLETE
      // ========================================

      navigate(COMPLETE_ROUTE, {
        replace: true,
      });

    } catch (error) {
      console.error(
        "Homework submission error:",
        error
      );

      setSubmissionError(
        "The request could not be sent. Please check your internet connection and try again."
      );

    } finally {
      setSubmitting(false);
    }
  }

  // ============================================
  // REDIRECTION SCREEN
  // ============================================

  // Don't show the old "Submission Sent" button
  // when the student has already submitted.

  if (submitted) {
    return (
      <div className="app">
        <div className="card p08dash-page">
          <div
            style={{
              textAlign: "center",
              padding: "80px 20px",
            }}
          >
            <CheckCircle2
              size={46}
              color="#8d72d9"
            />

            <h2>
              Homework submitted!
            </h2>

            <p>
              Opening your completion page...
            </p>

            <PrimaryButton
              onClick={() =>
                navigate(COMPLETE_ROUTE, {
                  replace: true,
                })
              }
            >
              View Homework Complete
              <ArrowRight size={18} />
            </PrimaryButton>
          </div>
        </div>
      </div>
    );
  }

  // ============================================
  // MAIN PAGE
  // ============================================

  return (
    <div className="app">
      <div className="card p08dash-page">

        {/* BACK BUTTON */}

        <button
          type="button"
          className="backButton"
          onClick={() =>
            navigate(
              "/project08/homework/conversation"
            )
          }
        >
          ← Back
        </button>

        <p className="p08dash-label">
          PROJECT 08 / HOMEWORK / ACTIVITY 03
        </p>

        {/* HERO */}

        <header className="p08dash-hero">
          <div className="p08dash-heroText">

            <span className="p08dash-pill">
              <FileText size={16} />
              FINAL HOMEWORK TASK
            </span>

            <h1>
              The Weekly <span>Update</span>
            </h1>

            <p>
              The team has checked its progress.
              Now prepare a short update for the
              client using the Present Perfect.
              Your writing will be sent to your teacher.
            </p>

            <div className="p08dash-tags">
              <span>Writing practice</span>
              <span>Present Perfect</span>
              <span>Final submission</span>
            </div>
          </div>

          <img
            src="/natalia-engineer.png"
            alt="Natalia preparing a project update"
            className="p08dash-natalia"
          />
        </header>

        {/* STUDENT NAME */}

        {studentName && (
          <div className="p08dash-student">
            <CheckCircle2 size={17} />
            Working as <strong>{studentName}</strong>
          </div>
        )}

        <main className="p08dash-main">

          {/* WRITING INSTRUCTIONS */}

          <section className="p08dash-sectionHeading">

            <span className="p08dash-eyebrow">
              YOUR FINAL MISSION
            </span>

            <h2>
              Write a project progress update
            </h2>

            <p>
              Imagine you're preparing a message
              for the client. Explain what the team
              has completed and what isn't ready yet.
              Use the Present Perfect.
            </p>

          </section>

          {/* PROJECT INFORMATION */}

          <section className="p08dash-task">

            <div className="p08dash-taskHeading">
              <ClipboardList size={23} />
              <h3>Project information</h3>
            </div>

            <p className="p08dash-detail">
              Use these notes to prepare your update.
              You don't need to include every task.
            </p>

            <div className="p08write-columns">

              {/* COMPLETED TASKS */}

              <div className="p08write-infoCard completed">

                <h4>
                  <CheckCircle2 size={19} />
                  Completed tasks
                </h4>

                <ul>
                  {completedTasks.map((task) => (
                    <li key={task}>
                      {task}
                    </li>
                  ))}
                </ul>

              </div>

              {/* UNFINISHED TASKS */}

              <div className="p08write-infoCard unfinished">

                <h4>
                  <ClipboardList size={19} />
                  Still unfinished
                </h4>

                <ul>
                  {unfinishedTasks.map((task) => (
                    <li key={task}>
                      {task}
                    </li>
                  ))}
                </ul>

              </div>

            </div>
          </section>

          {/* USEFUL LANGUAGE */}

          <section className="p08dash-task">

            <div className="p08dash-taskHeading">
              <Lightbulb size={23} />
              <h3>Useful language</h3>
            </div>

            <p className="p08dash-detail">
              Use these phrases to help you
              prepare your update.
            </p>

            <div className="p08write-phrases">
              {usefulPhrases.map((phrase) => (
                <span key={phrase}>
                  {phrase}
                </span>
              ))}
            </div>

            <p className="p08write-tip">
              <strong>Remember:</strong>{" "}
              Present Perfect = have/has +
              past participle. Use{" "}
              <em>already</em> for completed tasks,{" "}
              <em>just</em> for very recent actions,
              and <em>yet</em> for unfinished tasks.
            </p>

          </section>

          {/* FINAL WRITING AREA */}

          <section className="p08dash-task">

            <div className="p08dash-taskHeading">
              <FileText size={23} />
              <h3>Your weekly update</h3>
            </div>

            <p className="p08dash-detail">
              Write your message below. Include
              completed tasks, unfinished tasks,
              and what the team needs to do next.
            </p>

            <label
              className="p08write-label"
              htmlFor="p08write-textarea"
            >
              Project progress update
            </label>

            <textarea
              id="p08write-textarea"
              className="p08write-textarea"
              value={writing}
              disabled={submitting}
              onChange={(event) => {
                setWriting(event.target.value);
                setSubmissionError("");
              }}
              placeholder={
                "Dear Client,\n\nHere is our weekly project update...\n\nBest regards,\n..."
              }
              rows={12}
            />

            {/* DRAFT STATUS */}

            <div className="p08write-draftStatus">

              <span>
                <Save size={16} />
                Your draft is saved automatically
                in this browser session.
              </span>

              <span>
                {wordCount}{" "}
                {wordCount === 1
                  ? "word"
                  : "words"}
              </span>

            </div>

            {/* ERROR MESSAGE */}

            {submissionError && (
              <p
                className="p08write-error"
                role="alert"
              >
                {submissionError}
              </p>
            )}

            {/* ACTION BUTTONS */}

            <div className="p08write-actions">

              <button
                type="button"
                className="p08dash-retry"
                onClick={clearDraft}
                disabled={
                  !hasWriting || submitting
                }
              >
                <RotateCcw size={18} />
                Clear Draft
              </button>

              <PrimaryButton
                disabled={
                  !hasWriting || submitting
                }
                onClick={submitHomework}
              >
                {submitting
                  ? "Submitting..."
                  : "Submit Homework"}

                {!submitting && (
                  <ArrowRight size={18} />
                )}
              </PrimaryButton>

            </div>

          </section>

          {/* FOOTER */}

          <div className="p08write-footerNote">
            <Sparkles size={18} />

            <span>
              Your final text and activity scores
              will be sent to your teacher
              when you submit.
            </span>
          </div>

        </main>
      </div>
    </div>
  );
}
