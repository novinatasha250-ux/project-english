
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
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
// PROJECT 08 — HOMEWORK ACTIVITY 01
// WHAT'S BEEN DONE?
// ============================================

const scenes = [
  {
    title: "Checking the drawings",
    subtitle: "The team reviews its completed work.",
    icon: FolderOpen,
    messages: [
      {
        speaker: "Natalia",
        text:
          "Good afternoon! It's Friday. Let's check what we've completed this week.",
      },
      {
        speaker: "Oksana",
        before: "I ",
        after: " reviewed the technical drawings.",
        answers: ["have", "'ve"],
        explanation:
          "Use have with I. Present Perfect = have + past participle.",
      },
      {
        speaker: "Nikita",
        before: "I have ",
        after: " the new pipe drawing.",
        answers: ["finished"],
        explanation:
          "Finish is regular: finish → finished.",
      },
      {
        speaker: "Alexander",
        before: "Oksana ",
        after: " checked the calculations.",
        answers: ["has", "'s"],
        explanation:
          "Use has with he, she, or a person's name.",
      },
    ],
  },
  {
    title: "The client update",
    subtitle: "The engineers discuss recent progress.",
    icon: FileCheck2,
    messages: [
      {
        speaker: "Natalia",
        text:
          "Great! What about the client's comments? Have we received them?",
      },
      {
        speaker: "Alexander",
        before: "Yes, we have ",
        after: " the client's comments.",
        answers: ["received"],
        explanation:
          "Receive is regular: receive → received.",
      },
      {
        speaker: "Oksana",
        before: "I've already ",
        after: " the document list.",
        answers: ["updated"],
        explanation:
          "After have, use the past participle: updated.",
      },
      {
        speaker: "Nikita",
        before: "I haven't ",
        after: " the final drawing yet.",
        answers: ["sent"],
        explanation:
          "Send is irregular: send → sent → sent. Use haven't + past participle.",
      },
    ],
  },
  {
    title: "What's still unfinished?",
    subtitle: "The team checks its remaining tasks.",
    icon: ClipboardCheck,
    messages: [
      {
        speaker: "Natalia",
        text:
          "We've made good progress. But let's check what isn't ready yet.",
      },
      {
        speaker: "Oksana",
        before: "Alexander, ",
        after: " you checked the final report?",
        answers: ["have"],
        explanation:
          "Present Perfect questions begin with Have or Has. Use have with you.",
      },
      {
        speaker: "Alexander",
        before: "No, I ",
        after: " checked it yet.",
        answers: ["haven't", "have not"],
        explanation:
          "Use haven't + past participle for an unfinished action.",
      },
      {
        speaker: "Nikita",
        before: "I've just ",
        after: " the revised drawing.",
        answers: ["prepared"],
        explanation:
          "Just goes between have and the past participle: I've just prepared.",
      },
      {
        speaker: "Natalia",
        text:
          "Excellent! We've completed several tasks, but we still need to check the report and send the final drawing.",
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

export default function HomeworkProgress08() {
  const navigate = useNavigate();

  const studentName =
    sessionStorage.getItem("project08StudentName") || "";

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
      "project08ProgressResult",
      JSON.stringify({
        name: studentName,
        activity: "What's Been Done?",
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

    sessionStorage.removeItem("project08ProgressResult");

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
          onClick={() => navigate("/project08/homework")}
        >
          ← Back
        </button>

        <p className="p04pack-label">
          PROJECT 08 / HOMEWORK / ACTIVITY 01
        </p>

        {/* HERO */}

        <header className="p04pack-hero">
          <div className="p04pack-heroText">
            <span className="p04pack-pill">
              <FileCheck2 size={16} />
              A WEEK OF PROGRESS
            </span>

            <h1>
              What's <span>Been Done?</span>
            </h1>

            <p>
              Join Oksana, Alexander, and Nikita
              as they check their weekly progress.
              Complete the messages using the
              Present Perfect.
            </p>

            <div className="p04pack-tags">
              <span>3 conversations</span>
              <span>9 messages to complete</span>
              <span>A2 Grammar</span>
            </div>
          </div>

          <img
            src="/natalia-engineer.png"
            alt="Engineer Natalia introducing the activity"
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
              <strong>Activity progress</strong>
              <span>{answeredCount} / {total}</span>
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

            {/* CONVERSATION TABS */}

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
                                    aria-label="Missing Present Perfect expression"
                                    onChange={(event) =>
                                      setDraft(event.target.value)
                                    }
                                    onKeyDown={(event) => {
                                      if (event.key === "Enter") {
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
                                    <b>{feedback.answer}</b>
                                  </p>
                                )}

                                <p>{feedback.explanation}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                <div ref={chatEndRef} />
              </div>

              {/* NEXT MESSAGE */}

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
          /* COMPLETION SCREEN */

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
              You've helped the team check
              its weekly progress.
            </p>

            <div className="p04pack-score">
              {score} <span>/ {total}</span>
            </div>

            <p>
              {score === total
                ? "Perfect! Every answer was correct."
                : "Good effort! Review the Present Perfect forms and keep practising."}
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
                  navigate("/project08/homework/conversation")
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
