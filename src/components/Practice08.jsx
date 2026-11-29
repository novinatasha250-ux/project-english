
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
// PROJECT 08 — PRESENT PERFECT PRACTICE
// WHAT HAVE YOU DONE?
// ============================================

const questions = [
  {
    type: "CHOOSE THE ANSWER",
    icon: ClipboardCheck,
    context:
      "Natalia is talking about her travel experiences.",
    question: "I ___ visited Singapore.",
    options: ["has", "have", "am"],
    answer: 1,
    explanation:
      "Use have with I, you, we, and they. The correct sentence is: I have visited Singapore.",
  },
  {
    type: "CHOOSE THE ANSWER",
    icon: ClipboardCheck,
    context:
      "Oksana has completed an important task at work.",
    question: "Oksana ___ finished the calculations.",
    options: ["have", "is", "has"],
    answer: 2,
    explanation:
      "Oksana = she. Use has + past participle: She has finished the calculations.",
  },
  {
    type: "CHOOSE THE ANSWER",
    icon: ClipboardCheck,
    context:
      "Alexander is talking about a film he watched before.",
    question: "I've ___ this film before.",
    options: ["seen", "saw", "see"],
    answer: 0,
    explanation:
      "See is irregular: see → saw → seen. Present Perfect uses the past participle seen.",
  },
  {
    type: "CHOOSE THE ANSWER",
    icon: ClipboardCheck,
    context:
      "Nikita completed a technical drawing a few minutes ago.",
    question: "I've ___ finished the drawing.",
    options: ["yet", "just", "ever"],
    answer: 1,
    explanation:
      "Just means a short time ago. We usually put it between have/has and the past participle.",
  },
  {
    type: "FIX THE MISTAKE",
    icon: PencilLine,
    context:
      "Alexander is talking about his experience with international projects.",
    question:
      "I have work on international projects.",
    options: [
      "I have worked on international projects.",
      "I has worked on international projects.",
      "I have working on international projects.",
    ],
    answer: 0,
    explanation:
      "Present Perfect uses have/has + past participle. Work is regular: work → worked.",
  },
  {
    type: "FIX THE MISTAKE",
    icon: PencilLine,
    context:
      "Oksana is asking Natalia about her life experiences.",
    question:
      "Have you ever went to Thailand?",
    options: [
      "Have you ever go to Thailand?",
      "Has you ever been to Thailand?",
      "Have you ever been to Thailand?",
    ],
    answer: 2,
    explanation:
      "Use Have you ever + past participle. Been is the past participle of be.",
  },
  {
    type: "FIX THE MISTAKE",
    icon: PencilLine,
    context:
      "Nikita is giving an update about an unfinished task.",
    question:
      "I haven't sent the documents already.",
    options: [
      "I hasn't sent the documents yet.",
      "I haven't sent the documents yet.",
      "I haven't send the documents yet.",
    ],
    answer: 1,
    explanation:
      "Use haven't + past participle. Yet usually goes at the end of negative Present Perfect sentences.",
  },
  {
    type: "COMPLETE THE CONVERSATION",
    icon: MessageCircle,
    context:
      "Natalia is asking Alexander about his travel experiences.",
    dialogue: [
      {
        speaker: "Natalia",
        text: "Have you ever been to Japan?",
      },
      {
        speaker: "Alexander",
        text: "No, I ___. But I'd love to go!",
      },
    ],
    question: "Complete Alexander's answer.",
    options: ["didn't", "haven't", "hasn't"],
    answer: 1,
    explanation:
      "When a question starts with Have you, the short negative answer is No, I haven't.",
  },
  {
    type: "COMPLETE THE CONVERSATION",
    icon: MessageCircle,
    context:
      "Oksana is checking whether Alexander has completed his work.",
    dialogue: [
      {
        speaker: "Oksana",
        text: "Have you checked the drawings yet?",
      },
      {
        speaker: "Alexander",
        text: "Yes, I've ___ checked them.",
      },
    ],
    question: "Complete Alexander's answer.",
    options: ["already", "yet", "never"],
    answer: 0,
    explanation:
      "Already tells us that an action is complete. We usually put it between have/has and the past participle.",
  },
  {
    type: "COMPLETE THE CONVERSATION",
    icon: MessageCircle,
    context:
      "Natalia is checking the team's progress before contacting the client.",
    dialogue: [
      {
        speaker: "Natalia",
        text: "Has Nikita prepared the final drawing?",
      },
      {
        speaker: "Oksana",
        text: "Yes, he ___. It's ready now.",
      },
    ],
    question: "Complete Oksana's answer.",
    options: ["have", "did", "has"],
    answer: 2,
    explanation:
      "When a question starts with Has he, the positive short answer is Yes, he has.",
  },
];

// ============================================
// PRACTICE PAGE
// ============================================

export default function Practice08() {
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
    navigate("/project08/complete", {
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
          onClick={() => navigate("/project08/examples")}
        >
          ← Back
        </button>

        <p className="p03p-projectLabel">
          PROJECT 08 / PRACTICE
        </p>

        {/* HERO */}

        <header className="p03p-hero">
          <span className="p03p-pill">
            <Sparkles size={16} />
            WHAT HAVE YOU DONE? CHALLENGE
          </span>

          <h1>How much have you learned?</h1>

          <p>
            Ten questions about everyday experiences,
            travel, and completed tasks. Practise
            Present Perfect forms, past participles,
            questions, and useful time words.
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

            {/* QUESTION TYPE */}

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

            {/* CONTEXT */}

            <div className="p03p-context">
              <span>THE SITUATION</span>
              <p>{question.context}</p>
            </div>

            {/* OPTIONAL CONVERSATION */}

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

            {/* QUESTION */}

            <h2 className="p03p-question">
              {question.question}
            </h2>

            <p className="p03p-instruction">
              {question.type === "FIX THE MISTAKE"
                ? "Choose the correct version."
                : "Choose the best answer."}
            </p>

            {/* ANSWERS */}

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
