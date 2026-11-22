
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  FolderOpen,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import "../styles/learn/homeworkPacking04.css";
import "../styles/learn/homeworkArrival04.css";
import "../styles/learn/homeworkMeeting05.css";

// ============================================
// PROJECT 07 — HOMEWORK ACTIVITY 01
// THE MISSING DRAWING
// ============================================

const scenes = [
  {
    title: "Preparing the drawings",
    subtitle:
      "The team discusses yesterday's design work.",
    icon: FolderOpen,
    messages: [
      {
        speaker: "Oksana",
        text:
          "Good morning! The client says drawing P-204 is missing from the project folder. Let's check what happened yesterday.",
      },
      {
        speaker: "Alexander",
        before:
          "Yesterday morning, I ",
        after:
          " the engineering calculations.",
        answers: ["checked"],
        explanation:
          "Check is a regular verb. Add -ed: checked.",
      },
      {
        speaker: "Nikita",
        before:
          "I ",
        after:
          " drawing P-204 at 10:15.",
        answers: ["updated"],
        explanation:
          "Update ends in -e, so add -d: updated.",
      },
      {
        speaker: "Oksana",
        before:
          "And I ",
        after:
          " the latest technical drawings at 9:00.",
        answers: ["reviewed"],
        explanation:
          "Review is a regular verb: review → reviewed.",
      },
    ],
  },
  {
    title: "Checking the project folder",
    subtitle:
      "The engineers check which files they sent.",
    icon: FileSearch,
    messages: [
      {
        speaker: "Oksana",
        text:
          "I prepared the project folder at 14:00 and sent it to the client at 16:00. But the client didn't receive drawing P-204.",
      },
      {
        speaker: "Nikita",
        before:
          "I ",
        after:
          " the updated drawing to you at 15:20.",
        answers: ["sent"],
        explanation:
          "Send is irregular: send → sent.",
      },
      {
        speaker: "Alexander",
        before:
          "Oksana, did you ",
        after:
          " the drawing in the final folder?",
        answers: ["check"],
        explanation:
          "After did, use the base verb: did you check?",
      },
      {
        speaker: "Oksana",
        before:
          "No, I ",
        after:
          " check every file before sending the folder.",
        answers: ["didn't", "did not"],
        explanation:
          "Use didn't + base verb to describe something that didn't happen.",
      },
    ],
  },
  {
    title: "Investigating the problem",
    subtitle:
      "The team reviews the evidence and plans the next step.",
    icon: ClipboardCheck,
    messages: [
      {
        speaker: "Alexander",
        text:
          "So Nikita sent the drawing internally, but it wasn't in the folder the client received. We still need to find out why.",
      },
      {
        speaker: "Nikita",
        before:
          "Did the client ",
        after:
          " the other drawings?",
        answers: ["receive"],
        explanation:
          "After did, use the base verb: receive.",
      },
      {
        speaker: "Oksana",
        before:
          "Yes, they ",
        after:
          " the other drawings, but P-204 was missing.",
        answers: ["received"],
        explanation:
          "Receive ends in -e, so add -d: received.",
      },
      {
        speaker: "Alexander",
        before:
          "We ",
        after:
          " an important problem. Now we need to check the final folder and send the missing drawing.",
        answers: ["found"],
        explanation:
          "Find is irregular: find → found.",
      },
    ],
  },
];

const total = scenes.reduce(
  (sum, scene) =>
    sum +
    scene.messages.filter((message) => message.answers).length,
  0
);

function normalize(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/g, "");
}

export default function HomeworkDrawings07() {
  const navigate = useNavigate();

  const studentName =
    sessionStorage.getItem("project07StudentName") || "";

  const [sceneIndex, setSceneIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [draft, setDraft] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);

  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  const scene = scenes[sceneIndex];
  const currentMessage = scene.messages[visibleCount - 1];

  const answeredCount = results.length;
  const score = results.filter((result) => result.correct).length;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [visibleCount, feedback, sceneIndex]);

  useEffect(() => {
    if (!feedback && currentMessage?.answers) {
      inputRef.current?.focus();
    }
  }, [visibleCount, sceneIndex, feedback, currentMessage]);

  function submitAnswer() {
    if (
      !currentMessage?.answers ||
      feedback ||
      !draft.trim()
    ) {
      return;
    }

    const correct = currentMessage.answers.some(
      (answer) => normalize(answer) === normalize(draft)
    );

    setResults((previous) => [
      ...previous,
      {
        scene: scene.title,
        speaker: currentMessage.speaker,
        answer: draft.trim(),
        correct,
      },
    ]);

    setFeedback({
      correct,
      answer: currentMessage.answers[0],
      explanation: currentMessage.explanation,
    });
  }

  function nextMessage() {
    if (currentMessage?.answers && !feedback) return;

    if (visibleCount < scene.messages.length) {
      setVisibleCount((previous) => previous + 1);
      setDraft("");
      setFeedback(null);
      return;
    }

    if (sceneIndex < scenes.length - 1) {
      setSceneIndex((previous) => previous + 1);
      setVisibleCount(1);
      setDraft("");
      setFeedback(null);
      return;
    }

    finishActivity();
  }

  function finishActivity() {
    sessionStorage.setItem(
      "project07DrawingsResult",
      JSON.stringify({
        name: studentName,
        activity: "The Missing Drawing",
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

  function restart() {
    setSceneIndex(0);
    setVisibleCount(1);
    setDraft("");
    setFeedback(null);
    setResults([]);
    setFinished(false);

    sessionStorage.removeItem("project07DrawingsResult");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  const readyForNext =
    !currentMessage?.answers || Boolean(feedback);

  const isLastScene = sceneIndex === scenes.length - 1;
  const isLastMessage =
    visibleCount === scene.messages.length;

  return (
    <div className="app">
      <div className="card p04pack-page p04arrival-page p05meeting-page">

        {/* BACK BUTTON */}

        <button
          type="button"
          className="backButton"
          onClick={() =>
            navigate("/project07/homework")
          }
        >
          ← Back
        </button>

        <p className="p04pack-label">
          PROJECT 07 / HOMEWORK / ACTIVITY 01
        </p>

        {/* HERO */}

        <header className="p04pack-hero">
          <div className="p04pack-heroText">
            <span className="p04pack-pill">
              <FileSearch size={16} />
              DESIGN PROJECT INVESTIGATION
            </span>

            <h1>
              The Missing <span>Drawing</span>
            </h1>

            <p>
              Join Oksana, Alexander, and Nikita
              as they investigate a missing
              technical drawing. Complete their
              messages using the Past Simple
              to discover what happened.
            </p>

            <div className="p04pack-tags">
              <span>3 conversations</span>
              <span>9 messages to complete</span>
              <span>A2 Grammar</span>
            </div>
          </div>

          <img
            src="/natalia-engineer.png"
            alt="Engineer Natalia introducing the investigation"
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

            {/* PROGRESS */}

            <div className="p04pack-progressHeader">
              <strong>Investigation progress</strong>
              <span>
                {answeredCount} / {total}
              </span>
            </div>

            <div
              className="p04pack-progressTrack"
              role="progressbar"
              aria-label="Messages completed"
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

            {/* SCENE TABS */}

            <div className="p04arrival-sceneTabs">
              {scenes.map((item, index) => {
                const SceneIcon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={[
                      "p04arrival-sceneTab",
                      index === sceneIndex
                        ? "p04arrival-sceneTabActive"
                        : "",
                      index < sceneIndex
                        ? "p04arrival-sceneTabDone"
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <SceneIcon size={17} />
                    <span>{item.title}</span>
                  </div>
                );
              })}
            </div>

            {/* GROUP CHAT */}

            <section className="p04arrival-messenger">
              <div className="p04arrival-messengerHeader">
                <div className="p04arrival-groupIcon">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <h2>{scene.title}</h2>
                  <p>{scene.subtitle}</p>
                </div>
              </div>

              <div className="p04arrival-messages">
                {scene.messages
                  .slice(0, visibleCount)
                  .map((message, index) => {
                    const active =
                      index === visibleCount - 1;
                    const hasQuestion =
                      Boolean(message.answers);

                    const questionOffset = scenes
                      .slice(0, sceneIndex)
                      .reduce(
                        (sum, item) =>
                          sum +
                          item.messages.filter(
                            (entry) => entry.answers
                          ).length,
                        0
                      );

                    const localQuestionIndex =
                      scene.messages
                        .slice(0, index + 1)
                        .filter(
                          (entry) => entry.answers
                        ).length - 1;

                    const result = hasQuestion
                      ? results[
                          questionOffset +
                            localQuestionIndex
                        ]
                      : null;

                    return (
                      <div
                        className="p04arrival-chatRow"
                        key={`${sceneIndex}-${index}`}
                      >
                        <div className="p04arrival-avatar">
                          {message.speaker[0]}
                        </div>

                        <div className="p04arrival-bubble">
                          <strong>{message.speaker}</strong>

                          {!hasQuestion ? (
                            <p>{message.text}</p>
                          ) : (
                            <>
                              <div className="p04arrival-sentence">
                                <span>{message.before}</span>

                                {active && !feedback ? (
                                  <input
                                    ref={inputRef}
                                    type="text"
                                    value={draft}
                                    placeholder="Your answer"
                                    aria-label="Missing Past Simple expression"
                                    onChange={(event) =>
                                      setDraft(
                                        event.target.value
                                      )
                                    }
                                    onKeyDown={(event) => {
                                      if (
                                        event.key === "Enter"
                                      ) {
                                        submitAnswer();
                                      }
                                    }}
                                  />
                                ) : (
                                  <span
                                    className={
                                      result?.correct
                                        ? "p04arrival-filledCorrect"
                                        : "p04arrival-filledWrong"
                                    }
                                  >
                                    {result?.answer || "___"}
                                  </span>
                                )}

                                <span>{message.after}</span>
                              </div>

                              {active && !feedback && (
                                <button
                                  type="button"
                                  className="p04arrival-send"
                                  disabled={!draft.trim()}
                                  onClick={submitAnswer}
                                >
                                  <Send size={16} />
                                  Send answer
                                </button>
                              )}
                            </>
                          )}

                          {active && feedback && (
                            <div
                              className={`p04arrival-feedback ${
                                feedback.correct
                                  ? "p04arrival-feedbackCorrect"
                                  : "p04arrival-feedbackWrong"
                              }`}
                              role="status"
                            >
                              <img
                                src={
                                  feedback.correct
                                    ? "/natalia-correct.png"
                                    : "/natalia-wrong.png"
                                }
                                alt="Natalia giving feedback"
                              />

                              <div>
                                <strong>
                                  {feedback.correct
                                    ? "That's right!"
                                    : "Not quite!"}
                                </strong>

                                {!feedback.correct && (
                                  <p>
                                    Correct answer:{" "}
                                    <b>
                                      {feedback.answer}
                                    </b>
                                  </p>
                                )}

                                <p>
                                  {feedback.explanation}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                <div ref={chatEndRef} />
              </div>

              <div className="p04arrival-nextArea">
                <PrimaryButton
                  disabled={!readyForNext}
                  onClick={nextMessage}
                >
                  {isLastScene && isLastMessage
                    ? "Finish Activity"
                    : isLastMessage
                      ? "Next Conversation"
                      : "Next Message"}

                  <ArrowRight size={18} />
                </PrimaryButton>
              </div>
            </section>
          </main>
        ) : (
          <main className="p04pack-result">
            <img
              src="/natalia-engineer.png"
              alt="Engineer Natalia"
              className="p05meeting-completionNatalia"
            />

            <div className="p04pack-resultIcon">
              <Sparkles size={32} />
            </div>

            <h2>Activity 01 complete!</h2>

            <p>
              Great work
              {studentName ? `, ${studentName}` : ""}!
              You've helped the team investigate
              the missing technical drawing.
            </p>

            <div className="p04pack-score">
              {score} <span>/ {total}</span>
            </div>

            <p>
              {score === total
                ? "Perfect! Every answer was correct."
                : "Good effort! Review the Past Simple forms and keep practising."}
            </p>

            <div className="p04pack-resultActions">
              <button
                type="button"
                className="p04pack-retry"
                onClick={restart}
              >
                <RotateCcw size={18} />
                Try Again
              </button>

              <PrimaryButton
                onClick={() =>
                  navigate("/project07/homework/comments")
                }
              >
                Activity 02
                <ArrowRight size={18} />
              </PrimaryButton>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
