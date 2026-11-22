
import { useState, useRef, useLayoutEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
  MessageCircle,
  PencilLine,
  Sparkles,
  XCircle,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import "../styles/learn/practice03.css";

// ============================================
// PROJECT 07 — PAST SIMPLE PRACTICE
// WHAT WENT WRONG?
// ============================================

const questions = [
  {
    type: "CHOOSE THE ANSWER",
    icon: ClipboardCheck,
    context:
      "Yesterday, Nikita began the morning shift at the factory.",
    question: "Nikita ___ the machine at 8:00.",
    options: [
      "start",
      "started",
      "did started",
    ],
    answer: 1,
    explanation:
      "Start is a regular verb. Add -ed to describe a completed past action: started.",
  },
  {
    type: "CHOOSE THE ANSWER",
    icon: ClipboardCheck,
    context:
      "Alexander inspected the equipment during the morning shift.",
    question: "Alexander ___ the temperature at 9:15.",
    options: [
      "checked",
      "check",
      "did checked",
    ],
    answer: 0,
    explanation:
      "Check is regular: check → checked. We use the Past Simple for a completed action.",
  },
  {
    type: "CHOOSE THE ANSWER",
    icon: ClipboardCheck,
    context:
      "At 10:30, Oksana noticed an unusual sound near the motor.",
    question: "Oksana ___ a strange noise.",
    options: [
      "heared",
      "hear",
      "heard",
    ],
    answer: 2,
    explanation:
      "Hear is irregular: hear → heard. We don't add -ed.",
  },
  {
    type: "CHOOSE THE ANSWER",
    icon: ClipboardCheck,
    context:
      "Nikita switched off the machine five minutes after Oksana reported the noise.",
    question: "Nikita ___ the machine at 10:35.",
    options: [
      "stoped",
      "stopped",
      "did stopped",
    ],
    answer: 1,
    explanation:
      "Stop doubles the final p before -ed: stop → stopped.",
  },
  {
    type: "FIX THE MISTAKE",
    icon: PencilLine,
    context:
      "Alexander is writing about his actions after the machine stopped.",
    question:
      "I goed to the production area and inspected the motor.",
    options: [
      "I went to the production area and inspected the motor.",
      "I did went to the production area and inspected the motor.",
      "I go to the production area and inspected the motor.",
    ],
    answer: 0,
    explanation:
      "Go is irregular: go → went. We use went in a positive Past Simple sentence.",
  },
  {
    type: "FIX THE MISTAKE",
    icon: PencilLine,
    context:
      "The team didn't restart the machine before completing the safety checks.",
    question:
      "We didn't restarted the machine.",
    options: [
      "We don't restarted the machine.",
      "We didn't restart the machine.",
      "We didn't restarting the machine.",
    ],
    answer: 1,
    explanation:
      "After didn't, use the base verb: didn't restart.",
  },
  {
    type: "FIX THE MISTAKE",
    icon: PencilLine,
    context:
      "Natalia wants to ask Nikita about the machine shutdown.",
    question:
      "When did you stopped the machine?",
    options: [
      "When you stopped the machine?",
      "When did you stopping the machine?",
      "When did you stop the machine?",
    ],
    answer: 2,
    explanation:
      "After did, use the base form: When did you stop the machine?",
  },
  {
    type: "COMPLETE THE CONVERSATION",
    icon: MessageCircle,
    context:
      "Natalia is checking the details of the incident.",
    dialogue: [
      {
        speaker: "Natalia",
        text: "Did you see any warning lights?",
      },
      {
        speaker: "Oksana",
        text: "No, I ___. I only heard a strange noise.",
      },
    ],
    question: "Complete Oksana's answer.",
    options: ["didn't", "wasn't", "don't"],
    answer: 0,
    explanation:
      "Use No, I didn't as a short negative answer to a question beginning with Did.",
  },
  {
    type: "COMPLETE THE CONVERSATION",
    icon: MessageCircle,
    context:
      "Alexander is explaining what he discovered during the inspection.",
    dialogue: [
      {
        speaker: "Natalia",
        text: "What did you find near the motor?",
      },
      {
        speaker: "Alexander",
        text: "I ___ a loose part.",
      },
    ],
    question: "Complete Alexander's answer.",
    options: ["finded", "found", "did found"],
    answer: 1,
    explanation:
      "Find is irregular: find → found.",
  },
  {
    type: "COMPLETE THE CONVERSATION",
    icon: MessageCircle,
    context:
      "Natalia is preparing the final incident timeline.",
    dialogue: [
      {
        speaker: "Natalia",
        text: "Was the temperature normal at 9:15?",
      },
      {
        speaker: "Alexander",
        text: "Yes, it ___. I checked it myself.",
      },
    ],
    question: "Complete Alexander's answer.",
    options: ["did", "were", "was"],
    answer: 2,
    explanation:
      "For a question beginning with Was, use was in the short answer: Yes, it was.",
  },
];

// ============================================
// PRACTICE PAGE
// ============================================

export default function Practice07() {
  const navigate = useNavigate();
  const quizRef = useRef(null);
  const shouldScrollToQuestion = useRef(false);

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  const question = questions[current];
  const QuestionIcon = question.icon;

  const isCorrect = selected === question.answer;
  const isLast = current === questions.length - 1;
  const progress = ((current + 1) / questions.length) * 100;

  useLayoutEffect(() => {
    if (!shouldScrollToQuestion.current) return;

    shouldScrollToQuestion.current = false;

    quizRef.current?.scrollIntoView({
      behavior: "instant",
      block: "start",
    });
  }, [current]);

  function checkAnswer() {
    if (selected === null || checked) return;

    if (isCorrect) {
      setScore((previous) => previous + 1);
    }

    setChecked(true);
  }

  function nextQuestion() {
    shouldScrollToQuestion.current = true;
    setCurrent((previous) => previous + 1);
    setSelected(null);
    setChecked(false);
  }

  function finishQuiz() {
    navigate("/project07/complete", {
      state: {
        score,
        total: questions.length,
      },
    });
  }

  return (
    <div className="app">
      <div className="card p03p-page">

        {/* BACK BUTTON */}

        <button
          type="button"
          className="backButton"
          onClick={() => navigate("/project07/examples")}
        >
          ← Back
        </button>

        <p className="p03p-projectLabel">
          PROJECT 07 / PRACTICE
        </p>

        {/* HERO */}

        <header className="p03p-hero">
          <span className="p03p-pill">
            <Sparkles size={16} />
            WHAT WENT WRONG? CHALLENGE
          </span>

          <h1>Can you reconstruct the incident?</h1>

          <p>
            Ten questions about the factory investigation.
            Practise Past Simple verbs, negatives,
            and questions.
          </p>

          <div className="p03p-heroTags">
            <span>10 questions</span>
            <span>Instant feedback</span>
            <span>Final score</span>
          </div>
        </header>

        {/* LESSON PROGRESS */}

        <div
          className="p03p-lessonDots"
          aria-label="Lesson step 3 of 3"
        >
          <span />
          <span />
          <span className="p03p-activeDot" />
        </div>

        {/* QUIZ */}

        <main className="p03p-content" ref={quizRef}>

          <div className="p03p-progressTop">
            <span>
              QUESTION {current + 1} / {questions.length}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>

          <div
            className="p03p-progressTrack"
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuenow={current + 1}
            aria-valuemin={0}
            aria-valuemax={questions.length}
          >
            <div style={{ width: `${progress}%` }} />
          </div>

          <div className="p03p-quizCard" key={current}>

            <div className="p03p-typeRow">
              <div className="p03p-typeIcon">
                <QuestionIcon
                  size={25}
                  strokeWidth={1.8}
                />
              </div>

              <span className="p03p-typeLabel">
                {question.type}
              </span>
            </div>

            <div className="p03p-context">
              <span>THE SITUATION</span>
              <p>{question.context}</p>
            </div>

            {question.dialogue && (
              <div className="p03p-dialogue">
                {question.dialogue.map((line, index) => (
                  <div
                    key={index}
                    className={`p03p-message ${
                      index === 0
                        ? "p03p-messageLeft"
                        : "p03p-messageRight"
                    }`}
                  >
                    <span>{line.speaker}</span>
                    <p>{line.text}</p>
                  </div>
                ))}
              </div>
            )}

            <h2 className="p03p-question">
              {question.question}
            </h2>

            <p className="p03p-instruction">
              {question.type === "FIX THE MISTAKE"
                ? "Choose the correct version."
                : "Choose the best answer."}
            </p>

            <div className="p03p-options">
              {question.options.map((option, index) => {
                const isSelected = selected === index;
                const showCorrect =
                  checked && index === question.answer;
                const showWrong =
                  checked && isSelected && !isCorrect;

                const className = [
                  "p03p-option",
                  isSelected && !checked
                    ? "p03p-selected"
                    : "",
                  showCorrect ? "p03p-correct" : "",
                  showWrong ? "p03p-wrong" : "",
                ]
                  .filter(Boolean)
                  .join(" ");

                return (
                  <button
                    key={index}
                    type="button"
                    disabled={checked}
                    onClick={() => setSelected(index)}
                    className={className}
                  >
                    <span className="p03p-letter">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="p03p-optionText">
                      {option}
                    </span>

                    {showCorrect && (
                      <CheckCircle2 size={21} />
                    )}

                    {showWrong && (
                      <XCircle size={21} />
                    )}
                  </button>
                );
              })}
            </div>

            {/* ANSWER FEEDBACK */}

            {checked && (
              <div
                className={`p03p-feedback ${
                  isCorrect
                    ? "p03p-feedbackCorrect"
                    : "p03p-feedbackWrong"
                }`}
                role="status"
              >
                <div className="p03p-feedbackNatalia">
                  <img
                    src={
                      isCorrect
                        ? "/confetti.png"
                        : "/thinking-swirl.png"
                    }
                    alt=""
                    className="p03p-feedbackEffect"
                  />

                  <img
                    src={
                      isCorrect
                        ? "/natalia-correct.png"
                        : "/natalia-wrong.png"
                    }
                    alt="Natalia"
                    className="p03p-feedbackCharacter"
                  />
                </div>

                <div className="p03p-feedbackContent">
                  <div className="p03p-feedbackHeading">
                    {isCorrect ? (
                      <CheckCircle2 size={23} />
                    ) : (
                      <Lightbulb size={23} />
                    )}

                    <h3>
                      {isCorrect
                        ? "Great job!"
                        : "Almost there!"}
                    </h3>
                  </div>

                  {!isCorrect && (
                    <p className="p03p-correctAnswer">
                      Correct answer:{" "}
                      <strong>
                        {question.options[question.answer]}
                      </strong>
                    </p>
                  )}

                  <p>{question.explanation}</p>

                  <span className="p03p-scorePill">
                    Score: {score} / {questions.length}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* NAVIGATION */}

          <div className="p03p-actions">
            {!checked ? (
              <PrimaryButton
                onClick={checkAnswer}
                disabled={selected === null}
              >
                Check answer
              </PrimaryButton>
            ) : !isLast ? (
              <PrimaryButton onClick={nextQuestion}>
                Next question <ArrowRight size={18} />
              </PrimaryButton>
            ) : (
              <PrimaryButton onClick={finishQuiz}>
                See my results <ArrowRight size={18} />
              </PrimaryButton>
            )}
          </div>

        </main>
      </div>
    </div>
  );
}
