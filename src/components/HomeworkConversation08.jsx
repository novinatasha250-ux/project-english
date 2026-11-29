
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  HelpCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import "../styles/learn/homeworkDashboard08.css";

// ============================================
// PROJECT 08 — HOMEWORK ACTIVITY 02
// HAVE YOU FINISHED YET?
// ============================================

const tasks = [
  {
    id: 1,
    category: "STATUS UPDATE",
    title: "Technical drawings",
    detail:
      "Nikita uploaded the revised drawings five minutes ago.",
    question: "Choose the correct project update.",
    options: [
      "Nikita has just uploaded the drawings.",
      "Nikita hasn't uploaded the drawings yet.",
      "Nikita has never uploaded the drawings.",
    ],
    correct: 0,
    explanation:
      "Just describes something completed a very short time ago.",
  },
  {
    id: 2,
    category: "STATUS UPDATE",
    title: "Engineering calculations",
    detail:
      "Alexander finished the calculations yesterday. They are ready for the meeting.",
    question: "Choose the correct project update.",
    options: [
      "Alexander hasn't finished the calculations yet.",
      "Alexander has already finished the calculations.",
      "Alexander has just started the calculations.",
    ],
    correct: 1,
    explanation:
      "Already tells us the task is complete. The exact time is not important in this sentence.",
  },
  {
    id: 3,
    category: "STATUS UPDATE",
    title: "Final report",
    detail:
      "Oksana is still working on the final report. It isn't ready.",
    question: "Choose the correct project update.",
    options: [
      "Oksana has already sent the report.",
      "Oksana has just finished the report.",
      "Oksana hasn't finished the report yet.",
    ],
    correct: 2,
    explanation:
      "Haven't/hasn't + past participle + yet describes an unfinished task.",
  },
  {
    id: 4,
    category: "CLIENT QUESTIONS",
    title: "Client approval",
    detail:
      "The client approved the revised design this morning.",
    question:
      "Client: Has the revised design been approved?",
    options: [
      "Yes, it has.",
      "Yes, it have.",
      "No, it hasn't.",
    ],
    correct: 0,
    explanation:
      "Use Yes, it has for a positive short answer with a singular subject.",
  },
  {
    id: 5,
    category: "CLIENT QUESTIONS",
    title: "Project documents",
    detail:
      "The engineers haven't sent the final project documents.",
    question:
      "Client: Have you sent the final documents yet?",
    options: [
      "Yes, we did.",
      "No, we haven't.",
      "No, we hasn't.",
    ],
    correct: 1,
    explanation:
      "Use No, we haven't to answer a Present Perfect question negatively.",
  },
  {
    id: 6,
    category: "CLIENT QUESTIONS",
    title: "Updated drawing list",
    detail:
      "Oksana has completed the updated drawing list.",
    question:
      "Client: Has Oksana updated the drawing list?",
    options: [
      "Yes, she have.",
      "No, she hasn't.",
      "Yes, she has.",
    ],
    correct: 2,
    explanation:
      "Use Yes, she has for a positive short answer about Oksana.",
  },
];

const checklist = [
  {
    id: 7,
    title: "Revised drawings",
    detail: "Uploaded five minutes ago",
    options: ["Completed", "Not completed"],
    correct: 0,
    explanation: "The revised drawings have just been uploaded.",
  },
  {
    id: 8,
    title: "Final report",
    detail: "Oksana is still working on it",
    options: ["Completed", "Not completed"],
    correct: 1,
    explanation: "Oksana hasn't finished the final report yet.",
  },
  {
    id: 9,
    title: "Engineering calculations",
    detail: "Finished yesterday",
    options: ["Completed", "Not completed"],
    correct: 0,
    explanation: "Alexander has already finished the calculations.",
  },
];

const total = tasks.length + checklist.length;

export default function HomeworkConversation08() {
  const navigate = useNavigate();

  const studentName =
    sessionStorage.getItem("project08StudentName") || "";

  const [answers, setAnswers] = useState({});
  const [stage, setStage] = useState(0);
  const [finished, setFinished] = useState(false);

  const allQuestions = [...tasks, ...checklist];
  const answeredCount = Object.keys(answers).length;
  const score = allQuestions.filter(
    (item) => answers[item.id] === item.correct
  ).length;

  function chooseAnswer(id, optionIndex) {
    if (answers[id] !== undefined) return;

    setAnswers((previous) => ({
      ...previous,
      [id]: optionIndex,
    }));
  }

  function stageComplete() {
    const required =
      stage === 0
        ? tasks.slice(0, 3)
        : stage === 1
        ? tasks.slice(3)
        : checklist;

    return required.every(
      (item) => answers[item.id] !== undefined
    );
  }

  function nextStage() {
    if (!stageComplete()) return;

    if (stage < 2) {
      setStage((previous) => previous + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const results = allQuestions.map((item) => ({
      question: item.title,
      answer: item.options[answers[item.id]],
      correct: answers[item.id] === item.correct,
      correctAnswer: item.options[item.correct],
    }));

    sessionStorage.setItem(
      "project08ConversationResult",
      JSON.stringify({
        name: studentName,
        activity: "Have You Finished Yet?",
        score,
        total,
        answers: results,
        completedAt: new Date().toISOString(),
      })
    );

    setFinished(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function restart() {
    setAnswers({});
    setStage(0);
    setFinished(false);

    sessionStorage.removeItem("project08ConversationResult");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const currentItems =
    stage === 0
      ? tasks.slice(0, 3)
      : stage === 1
      ? tasks.slice(3)
      : checklist;

  const stageTitles = [
    "Project Status",
    "Client Questions",
    "Final Checklist",
  ];

  return (
    <div className="app">
      <div className="card p08dash-page">

        <button
          type="button"
          className="backButton"
          onClick={() => navigate("/project08/homework")}
        >
          ← Back
        </button>

        <p className="p08dash-label">
          PROJECT 08 / HOMEWORK / ACTIVITY 02
        </p>

        <header className="p08dash-hero">
          <div className="p08dash-heroText">
            <span className="p08dash-pill">
              <ClipboardCheck size={16} />
              PROJECT STATUS DASHBOARD
            </span>

            <h1>
              Have You <span>Finished Yet?</span>
            </h1>

            <p>
              The client meeting is approaching.
              Check the project status, answer the
              client's questions, and prepare the
              final checklist.
            </p>

            <div className="p08dash-tags">
              <span>3 stages</span>
              <span>9 decisions</span>
              <span>A2 Grammar</span>
            </div>
          </div>

          <img
            src="/natalia-engineer.png"
            alt="Natalia at her engineering desk"
            className="p08dash-natalia"
          />
        </header>

        {studentName && (
          <div className="p08dash-student">
            <CheckCircle2 size={17} />
            Working as <strong>{studentName}</strong>
          </div>
        )}

        {!finished ? (
          <main className="p08dash-main">

            <div className="p08dash-progressTop">
              <strong>Dashboard progress</strong>
              <span>{answeredCount} / {total}</span>
            </div>

            <div className="p08dash-progressTrack">
              <div
                style={{
                  width: `${(answeredCount / total) * 100}%`,
                }}
              />
            </div>

            <div className="p08dash-stages">
              {stageTitles.map((title, index) => (
                <div
                  key={title}
                  className={`p08dash-stage ${
                    stage === index ? "active" : ""
                  } ${stage > index ? "done" : ""}`}
                >
                  {stage > index ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                  {title}
                </div>
              ))}
            </div>

            <div className="p08dash-sectionHeading">
              <span className="p08dash-eyebrow">
                STAGE {stage + 1} OF 3
              </span>

              <h2>{stageTitles[stage]}</h2>

              <p>
                {stage === 0
                  ? "Read each task update and choose the correct Present Perfect sentence."
                  : stage === 1
                  ? "Read the project information and choose the correct answer to the client's question."
                  : "Decide which tasks are complete and which still need attention."}
              </p>
            </div>

            <div className="p08dash-taskGrid">
              {currentItems.map((item) => {
                const selected = answers[item.id];
                const answered = selected !== undefined;
                const correct = selected === item.correct;

                return (
                  <article
                    className="p08dash-task"
                    key={item.id}
                  >
                    <div className="p08dash-taskTop">
                      <span className="p08dash-taskNumber">
                        {String(item.id).padStart(2, "0")}
                      </span>

                      <span className="p08dash-category">
                        {item.category ||
                          "FINAL CHECKLIST"}
                      </span>

                      {answered && (
                        <span
                          className={`p08dash-resultIcon ${
                            correct ? "correct" : "wrong"
                          }`}
                        >
                          {correct ? (
                            <CheckCircle2 size={19} />
                          ) : (
                            <XCircle size={19} />
                          )}
                        </span>
                      )}
                    </div>

                    <div className="p08dash-taskHeading">
                      <FileCheck2 size={22} />
                      <h3>{item.title}</h3>
                    </div>

                    <p className="p08dash-detail">
                      {item.detail}
                    </p>

                    <div className="p08dash-question">
                      <HelpCircle size={18} />
                      <strong>
                        {item.question ||
                          "What is the task status?"}
                      </strong>
                    </div>

                    <div className="p08dash-options">
                      {item.options.map(
                        (option, optionIndex) => {
                          const isSelected =
                            selected === optionIndex;

                          const isCorrectOption =
                            answered &&
                            optionIndex === item.correct;

                          return (
                            <button
                              type="button"
                              key={option}
                              disabled={answered}
                              onClick={() =>
                                chooseAnswer(
                                  item.id,
                                  optionIndex
                                )
                              }
                              className={`p08dash-option ${
                                isCorrectOption
                                  ? "correct"
                                  : ""
                              } ${
                                isSelected &&
                                !correct
                                  ? "wrong"
                                  : ""
                              }`}
                            >
                              <span className="p08dash-optionLetter">
                                {String.fromCharCode(
                                  65 + optionIndex
                                )}
                              </span>

                              <span>{option}</span>

                              {isCorrectOption && (
                                <CheckCircle2 size={18} />
                              )}

                              {isSelected &&
                                !correct && (
                                  <XCircle size={18} />
                                )}
                            </button>
                          );
                        }
                      )}
                    </div>

                    {answered && (
                      <div
                        className={`p08dash-feedback ${
                          correct ? "correct" : "wrong"
                        }`}
                      >
                        <img
                          src={
                            correct
                              ? "/natalia-correct.png"
                              : "/natalia-wrong.png"
                          }
                          alt="Natalia giving feedback"
                        />

                        <div>
                          <strong>
                            {correct
                              ? "That's right!"
                              : "Not quite!"}
                          </strong>

                          {!correct && (
                            <p>
                              Correct answer:{" "}
                              <b>
                                {
                                  item.options[
                                    item.correct
                                  ]
                                }
                              </b>
                            </p>
                          )}

                          <p>{item.explanation}</p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            <div className="p08dash-nextArea">
              <PrimaryButton
                disabled={!stageComplete()}
                onClick={nextStage}
              >
                {stage === 2
                  ? "Finish Activity"
                  : "Continue to Next Stage"}

                <ArrowRight size={18} />
              </PrimaryButton>
            </div>
          </main>
        ) : (
          <main className="p08dash-complete">
            <img
              src="/natalia-engineer.png"
              alt="Natalia"
              className="p08dash-completeNatalia"
            />

            <Sparkles
              size={34}
              className="p08dash-sparkle"
            />

            <h2>Dashboard complete!</h2>

            <p>
              Great work
              {studentName
                ? `, ${studentName}`
                : ""}!
              You've checked the project status
              and prepared for the client meeting.
            </p>

            <div className="p08dash-score">
              {score} <span>/ {total}</span>
            </div>

            <p>
              {score === total
                ? "Perfect! Every decision was correct."
                : "Good effort! Review the feedback and keep practising."}
            </p>

            <div className="p08dash-completeActions">
              <button
                type="button"
                className="p08dash-retry"
                onClick={restart}
              >
                <RotateCcw size={18} />
                Try Again
              </button>

              <PrimaryButton
                onClick={() =>
                  navigate("/project08/homework/update")
                }
              >
                Activity 03
                <ArrowRight size={18} />
              </PrimaryButton>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
