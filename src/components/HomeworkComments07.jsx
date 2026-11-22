
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  MessageSquareText,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import "../styles/learn/homeworkRobots05.css";

// ============================================
// PROJECT 07 — HOMEWORK ACTIVITY 02
// THE CLIENT'S COMMENTS
// ============================================

// Fictional design project at CXPP, Kazan.

const comments = [
  {
    id: "01",
    document: "Drawing P-204",
    clientComment: "Please change the pipe diameter.",
    teamAction: "Nikita updated the drawing.",
    status: "Updated",
  },
  {
    id: "02",
    document: "Layout L-108",
    clientComment: "Please move the pump.",
    teamAction: "Alexander changed the layout.",
    status: "Updated",
  },
  {
    id: "03",
    document: "Calculation C-12",
    clientComment: "Please check the pressure calculation.",
    teamAction: "Oksana checked the calculation.",
    status: "Checked",
  },
  {
    id: "04",
    document: "Document list",
    clientComment: "Please add the missing drawing.",
    teamAction: "The team hasn't sent it yet.",
    status: "Not sent",
  },
];

const questions = [
  {
    context:
      "The client asked Nikita to change the pipe diameter in drawing P-204.",
    question:
      "What ___ the client ask Nikita to change?",
    options: ["did", "was", "does"],
    answer: 0,
    explanation:
      "Use did + subject + base verb: What did the client ask?",
  },
  {
    context:
      "Nikita updated drawing P-204 after reading the client's comment.",
    question:
      "Nikita ___ the drawing.",
    options: ["update", "updated", "did updated"],
    answer: 1,
    explanation:
      "Update is a regular verb. In the Past Simple, use updated.",
  },
  {
    context:
      "The client requested a new position for the pump. Alexander changed layout L-108.",
    question:
      "Which question is correct?",
    options: [
      "Did Alexander changed the layout?",
      "Did Alexander change the layout?",
      "Does Alexander changed the layout?",
    ],
    answer: 1,
    explanation:
      "After did, use the base verb: Did Alexander change the layout?",
  },
  {
    context:
      "Oksana checked the pressure calculation after the client requested a review.",
    question:
      "Oksana ___ the pressure calculation.",
    options: ["checked", "check", "did checked"],
    answer: 0,
    explanation:
      "In a positive Past Simple sentence, use checked.",
  },
  {
    context:
      "The team updated the drawing, but the missing file was not included in the documents sent to the client.",
    question:
      "The team ___ the missing drawing to the client.",
    options: [
      "didn't sent",
      "didn't send",
      "wasn't send",
    ],
    answer: 1,
    explanation:
      "Use didn't + base verb. Send is the base form, not sent.",
  },
  {
    context:
      "The client sent four comments about the project documents.",
    question:
      "Choose the correct Past Simple question.",
    options: [
      "How many comments did the client send?",
      "How many comments did the client sent?",
      "How many comments the client sent?",
    ],
    answer: 0,
    explanation:
      "Use How many + noun + did + subject + base verb.",
  },
  {
    context:
      "Alexander changed the pump position in the layout.",
    question:
      "Alexander ___ the layout after the client's request.",
    options: ["change", "changed", "did changed"],
    answer: 1,
    explanation:
      "Change ends in -e. Add -d to make the Past Simple: changed.",
  },
  {
    context:
      "The team updated P-204, changed L-108, and checked C-12. The missing drawing was not sent to the client.",
    question:
      "Which statement is correct?",
    options: [
      "The team didn't update any drawings.",
      "The team completed every client request.",
      "The team completed three actions, but one issue remained.",
    ],
    answer: 2,
    explanation:
      "The team completed three actions. The missing drawing still needed to be sent.",
  },
];

const groups = [
  {
    title: "01 · Design changes",
    subtitle:
      "Read what the client requested and what the engineers changed.",
    icon: FileText,
    start: 0,
    end: 3,
  },
  {
    title: "02 · Checking the documents",
    subtitle:
      "Practise Past Simple statements and negatives.",
    icon: FileCheck2,
    start: 3,
    end: 5,
  },
  {
    title: "03 · Reviewing the response",
    subtitle:
      "Check questions and understand the project's progress.",
    icon: ClipboardCheck,
    start: 5,
    end: 8,
  },
];

export default function HomeworkComments07() {
  const navigate = useNavigate();

  const studentName =
    sessionStorage.getItem("project07StudentName") || "";

  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [finished, setFinished] = useState(false);

  const total = questions.length;
  const answeredCount = Object.keys(checked).length;

  const score = questions.reduce((sum, question, index) => {
    const correct =
      checked[index] && answers[index] === question.answer;

    return sum + (correct ? 1 : 0);
  }, 0);

  const allChecked = answeredCount === total;

  function selectAnswer(index, optionIndex) {
    if (checked[index]) return;

    setAnswers((previous) => ({
      ...previous,
      [index]: optionIndex,
    }));
  }

  function checkAnswer(index) {
    if (answers[index] === undefined) return;

    setChecked((previous) => ({
      ...previous,
      [index]: true,
    }));
  }

  function finishActivity() {
    if (!allChecked) return;

    const result = {
      name: studentName,
      activity: "The Client's Comments",
      score,
      total,
      answers: questions.map((question, index) => ({
        question: question.question,
        selectedAnswer: question.options[answers[index]],
        correctAnswer: question.options[question.answer],
        correct: answers[index] === question.answer,
      })),
      completedAt: new Date().toISOString(),
    };

    sessionStorage.setItem(
      "project07CommentsResult",
      JSON.stringify(result)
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

    sessionStorage.removeItem("project07CommentsResult");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <div className="app">
      <div className="card p04pack-page">

        {/* BACK */}

        <button
          type="button"
          className="backButton"
          onClick={() =>
            navigate("/project07/homework/drawings")
          }
        >
          ← Back
        </button>

        <p className="p04pack-label">
          PROJECT 07 / HOMEWORK / ACTIVITY 02
        </p>

        {/* HERO */}

        <header className="p04pack-hero">
          <div className="p04pack-heroText">

            <span className="p04pack-pill">
              <MessageSquareText size={16} />
              DESIGN PROJECT INVESTIGATION
            </span>

            <h1>
              The Client's <span>Comments</span>
            </h1>

            <p>
              The client requested several changes
              to the project documents. Study the
              comments, check what the engineers did,
              and practise the Past Simple.
            </p>

            <div className="p04pack-tags">
              <span>8 questions</span>
              <span>Instant feedback</span>
              <span>A2 English</span>
            </div>
          </div>

          <img
            src="/natalia-engineer.png"
            alt="Natalia dressed as an engineer"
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

            {/* CLIENT COMMENTS */}

            <section className="p04pack-section">

              <div className="p04pack-sectionHeading">
                <div className="p04pack-sectionIcon">
                  <FileText size={23} />
                </div>

                <div>
                  <h2>Read the client's comments</h2>

                  <p>
                    Study the client's requests
                    and the engineering team's actions
                    before answering the questions.
                  </p>
                </div>
              </div>

              <div style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    textAlign: "left",
                    minWidth: "650px",
                  }}
                >
                  <thead>
                    <tr>
                      <th style={headerStyle}>
                        Document
                      </th>

                      <th style={headerStyle}>
                        Client's comment
                      </th>

                      <th style={headerStyle}>
                        Team's action
                      </th>

                      <th style={headerStyle}>
                        Status
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {comments.map((comment) => (
                      <tr key={comment.id}>
                        <td style={cellStyle}>
                          <strong>
                            {comment.document}
                          </strong>
                        </td>

                        <td style={cellStyle}>
                          {comment.clientComment}
                        </td>

                        <td style={cellStyle}>
                          {comment.teamAction}
                        </td>

                        <td style={cellStyle}>
                          {comment.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </section>

            {/* PROGRESS */}

            <div className="p04pack-progressHeader">
              <strong>
                Client comments review progress
              </strong>

              <span>
                {answeredCount} / {total} checked
              </span>
            </div>

            <div
              className="p04pack-progressTrack"
              role="progressbar"
              aria-valuenow={answeredCount}
              aria-valuemin={0}
              aria-valuemax={total}
              aria-label="Questions checked"
            >
              <div
                style={{
                  width: `${(answeredCount / total) * 100}%`,
                }}
              />
            </div>

            {/* QUESTION GROUPS */}

            {groups.map((group) => {
              const GroupIcon = group.icon;

              return (
                <section
                  className="p04pack-section"
                  key={group.title}
                >
                  <div className="p04pack-sectionHeading">

                    <div className="p04pack-sectionIcon">
                      <GroupIcon size={23} />
                    </div>

                    <div>
                      <h2>{group.title}</h2>
                      <p>{group.subtitle}</p>
                    </div>

                  </div>

                  {questions
                    .slice(group.start, group.end)
                    .map((question, localIndex) => {
                      const index = group.start + localIndex;
                      const isChecked = Boolean(checked[index]);

                      const isCorrect =
                        answers[index] === question.answer;

                      return (
                        <div
                          className="p04pack-questionCard"
                          key={index}
                        >

                          <div className="p04pack-questionTop">
                            <span>
                              QUESTION {index + 1}
                            </span>

                            {isChecked && (
                              <span
                                className={
                                  isCorrect
                                    ? "p04pack-statusCorrect"
                                    : "p04pack-statusWrong"
                                }
                              >
                                {isCorrect
                                  ? "Correct"
                                  : "Review"}
                              </span>
                            )}
                          </div>

                          <p className="p04pack-context">
                            {question.context}
                          </p>

                          <h3>{question.question}</h3>

                          <div className="p04pack-options">
                            {question.options.map(
                              (option, optionIndex) => {
                                const selected =
                                  answers[index] === optionIndex;

                                const showCorrect =
                                  isChecked &&
                                  optionIndex === question.answer;

                                const showWrong =
                                  isChecked &&
                                  selected &&
                                  !isCorrect;

                                const classes = [
                                  "p04pack-option",
                                  selected && !isChecked
                                    ? "p04pack-selected"
                                    : "",
                                  showCorrect
                                    ? "p04pack-correct"
                                    : "",
                                  showWrong
                                    ? "p04pack-wrong"
                                    : "",
                                ]
                                  .filter(Boolean)
                                  .join(" ");

                                return (
                                  <button
                                    type="button"
                                    key={optionIndex}
                                    className={classes}
                                    disabled={isChecked}
                                    onClick={() =>
                                      selectAnswer(
                                        index,
                                        optionIndex
                                      )
                                    }
                                  >
                                    <span className="p04pack-letter">
                                      {String.fromCharCode(
                                        65 + optionIndex
                                      )}
                                    </span>

                                    <span>{option}</span>

                                    {showCorrect && (
                                      <CheckCircle2 size={19} />
                                    )}

                                    {showWrong && (
                                      <XCircle size={19} />
                                    )}
                                  </button>
                                );
                              }
                            )}
                          </div>

                          {!isChecked ? (
                            <button
                              type="button"
                              className="p04pack-checkButton"
                              disabled={
                                answers[index] === undefined
                              }
                              onClick={() => checkAnswer(index)}
                            >
                              Check answer
                            </button>
                          ) : (
                            <div
                              className={`p04pack-feedback ${
                                isCorrect
                                  ? "p04pack-feedbackCorrect"
                                  : "p04pack-feedbackWrong"
                              }`}
                              role="status"
                            >
                              <div className="p04pack-feedbackTitle">
                                {isCorrect ? (
                                  <CheckCircle2 size={20} />
                                ) : (
                                  <XCircle size={20} />
                                )}

                                <strong>
                                  {isCorrect
                                    ? "Great job!"
                                    : "Let's review!"}
                                </strong>
                              </div>

                              {!isCorrect && (
                                <p>
                                  Correct answer:{" "}
                                  <strong>
                                    {
                                      question.options[
                                        question.answer
                                      ]
                                    }
                                  </strong>
                                </p>
                              )}

                              <p>
                                {question.explanation}
                              </p>
                            </div>
                          )}

                        </div>
                      );
                    })}
                </section>
              );
            })}

            {/* FINISH */}

            <div className="p04pack-bottom">

              <h2>
                {allChecked
                  ? "Client comments reviewed!"
                  : "Ready to review the changes?"}
              </h2>

              <p>
                {allChecked
                  ? "You've checked every answer. See how you did!"
                  : "Check all eight answers to finish this activity."}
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
          <main className="p04pack-result">

            <img
              src="/natalia-engineer.png"
              alt="Engineer Natalia celebrating your progress"
              className="p05robots-completionNatalia"
            />

            <div className="p04pack-resultIcon">
              <Sparkles size={32} />
            </div>

            <h2>Activity 02 complete!</h2>

            <p>
              Well done
              {studentName ? `, ${studentName}` : ""}!
              You've reviewed the client's comments
              and checked the team's design changes.
            </p>

            <div className="p04pack-score">
              {score} <span>/ {total}</span>
            </div>

            <p>
              {score === total
                ? "Perfect! Every answer was correct."
                : "Good effort! Review the explanations and keep practising."}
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
                  navigate("/project07/homework/update")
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

const headerStyle = {
  padding: "14px 12px",
  background: "#eee9fb",
  color: "#342b59",
  borderBottom: "2px solid #d9cef5",
  fontSize: "14px",
};

const cellStyle = {
  padding: "14px 12px",
  borderBottom: "1px solid #e8e5ef",
  fontSize: "14px",
  verticalAlign: "top",
};
