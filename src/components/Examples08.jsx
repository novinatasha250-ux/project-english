
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Lightbulb,
  Plane,
  Sparkles,
  Utensils,
  BriefcaseBusiness,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import "../styles/learn/examples04.css";

// ============================================
// PROJECT 08 — PRESENT PERFECT
// WHAT HAVE YOU DONE?
// ============================================

const scenarios = [
  {
    number: "01",
    label: "TRAVEL EXPERIENCES",
    title: "Have you ever been abroad?",
    icon: Plane,
    color: "purple",

    dialogue: [
      {
        speaker: "Natalia",
        text: "Alexander, have you ever been to Thailand?",
      },
      {
        speaker: "Alexander",
        text: "No, I haven't. But I've visited Vietnam.",
      },
      {
        speaker: "Natalia",
        text: "Really? Have you been to Ho Chi Minh City?",
      },
      {
        speaker: "Alexander",
        text: "Yes, I have! I've been there twice.",
      },
    ],

    focus:
      "Have you ever been...? / I've visited... / Yes, I have.",

    note:
      "We use Present Perfect to talk about life experiences without saying exactly when they happened. Ever means 'at any time in your life'.",

    question:
      "Complete: Have you ever ___ to Vietnam?",

    options: [
      "be",
      "been",
      "was",
    ],

    correct: 1,

    explanation:
      "Been is the past participle of be. We say: Have you ever been to Vietnam?",

    hint:
      "Remember: be → was/were → been.",
  },

  {
    number: "02",
    label: "TRYING SOMETHING NEW",
    title: "Have you tried it?",
    icon: Utensils,
    color: "teal",

    dialogue: [
      {
        speaker: "Oksana",
        text: "Natalia, have you ever tried Korean food?",
      },
      {
        speaker: "Natalia",
        text: "Yes, I have. I've tried kimchi and bibimbap.",
      },
      {
        speaker: "Oksana",
        text: "I've never tried bibimbap. Is it good?",
      },
      {
        speaker: "Natalia",
        text: "Yes, it's delicious! Have you ever eaten sushi?",
      },
      {
        speaker: "Oksana",
        text: "Of course! I've eaten sushi many times.",
      },
    ],

    focus:
      "Have you ever tried...? / I've never tried... / I've eaten...",

    note:
      "Use ever in questions about life experiences. Use never to say that something has not happened at any time in your life. Eat is irregular: eat → ate → eaten.",

    question:
      "Complete: I've never ___ Korean food.",

    options: [
      "eat",
      "ate",
      "eaten",
    ],

    correct: 2,

    explanation:
      "Eaten is the past participle of eat. We use it after have or has.",

    hint:
      "Remember: eat → ate → eaten.",
  },

  {
    number: "03",
    label: "A BUSY MORNING",
    title: "What have you finished?",
    icon: ClipboardCheck,
    color: "purple",

    dialogue: [
      {
        speaker: "Natalia",
        text: "Nikita, have you finished the new drawing?",
      },
      {
        speaker: "Nikita",
        text: "Yes, I've just finished it.",
      },
      {
        speaker: "Natalia",
        text: "Great! Has Alexander checked it?",
      },
      {
        speaker: "Nikita",
        text: "Yes, he has. He's already checked it.",
      },
      {
        speaker: "Natalia",
        text: "Excellent. We can send it to the client now.",
      },
    ],

    focus:
      "I've just finished... / Has he checked...? / He's already checked...",

    note:
      "Just means a short time ago. Already means the action is complete before now. Both words usually go between have/has and the past participle.",

    question:
      "Complete: Alexander ___ already checked the drawing.",

    options: [
      "have",
      "has",
      "did",
    ],

    correct: 1,

    explanation:
      "Use has with he, she, or it: Alexander has already checked the drawing.",

    hint:
      "Alexander = he. Choose the correct form of have.",
  },

  {
    number: "04",
    label: "UNFINISHED TASKS",
    title: "Not finished yet!",
    icon: Clock3,
    color: "teal",

    dialogue: [
      {
        speaker: "Oksana",
        text: "Alexander, have you sent the documents to the client yet?",
      },
      {
        speaker: "Alexander",
        text: "No, I haven't sent them yet.",
      },
      {
        speaker: "Oksana",
        text: "Have you checked the calculations?",
      },
      {
        speaker: "Alexander",
        text: "Yes, I've checked them, but I haven't written the email.",
      },
      {
        speaker: "Oksana",
        text: "OK. Let me know when you're ready.",
      },
    ],

    focus:
      "Have you ... yet? / I haven't ... yet. / I've checked...",

    note:
      "We often use yet in questions and negative sentences. It usually goes at the end. Haven't and hasn't are negative forms of Present Perfect.",

    question:
      "Complete: We haven't sent the documents ___.",

    options: [
      "already",
      "yet",
      "ever",
    ],

    correct: 1,

    explanation:
      "Yet is commonly used at the end of negative Present Perfect sentences.",

    hint:
      "Choose the word meaning 'until now' in a negative sentence.",
  },

  {
    number: "05",
    label: "THE WEEKLY UPDATE",
    title: "What has the team done?",
    icon: BriefcaseBusiness,
    color: "purple",

    dialogue: [
      {
        speaker: "Natalia",
        text: "Let's check our progress. Oksana, what have you completed?",
      },
      {
        speaker: "Oksana",
        text: "I've finished the calculations and updated the document list.",
      },
      {
        speaker: "Natalia",
        text: "Excellent. Nikita, have you sent the new drawing?",
      },
      {
        speaker: "Nikita",
        text: "No, I haven't sent it yet, but I've prepared it.",
      },
      {
        speaker: "Natalia",
        text: "And Alexander, have you checked the final documents?",
      },
      {
        speaker: "Alexander",
        text: "Yes, I have. Everything is ready for the client.",
      },
    ],

    focus:
      "What have you completed? / I've finished... / I haven't sent... yet.",

    note:
      "We use Present Perfect to give updates about completed and unfinished tasks. Use have/has + past participle. In questions, put have/has before the subject.",

    question:
      "Choose the correct question.",

    options: [
      "Have you finished the calculations?",
      "Did you finished the calculations?",
      "Have you finish the calculations?",
    ],

    correct: 0,

    explanation:
      "Use Have + subject + past participle: Have you finished the calculations?",

    hint:
      "Present Perfect questions use Have/Has + subject + past participle.",
  },
];

// ============================================
// INTERACTIVE SCENARIO CARD
// ============================================

function ScenarioCard({ scenario }) {
  const [selected, setSelected] = useState(null);

  const Icon = scenario.icon;
  const answered = selected !== null;
  const isCorrect = selected === scenario.correct;

  return (
    <article className={`p04e-card p04e-${scenario.color}`}>
      <div className="p04e-cardHeader">
        <div className="p04e-icon">
          <Icon size={27} strokeWidth={1.8} />
        </div>

        <div className="p04e-cardHeading">
          <span className="p04e-eyebrow">
            {scenario.number} / {scenario.label}
          </span>

          <h2>{scenario.title}</h2>
        </div>
      </div>

      {/* CONVERSATION */}

      <div className="p04e-dialogue">
        {scenario.dialogue.map((line, index) => (
          <div
            key={index}
            className={`p04e-message ${
              index % 2 === 0
                ? "p04e-messageLeft"
                : "p04e-messageRight"
            }`}
          >
            <span className="p04e-speaker">
              {line.speaker}
            </span>

            <p>{line.text}</p>
          </div>
        ))}
      </div>

      {/* GRAMMAR EXPLANATION */}

      <div className="p04e-focus">
        <span className="p04e-focusLabel">
          NOTICE THE GRAMMAR
        </span>

        <strong>{scenario.focus}</strong>

        <p>{scenario.note}</p>
      </div>

      {/* INTERACTIVE QUESTION */}

      <div className="p04e-check">
        <span className="p04e-eyebrow">
          YOUR TURN
        </span>

        <h3>{scenario.question}</h3>

        <div className="p04e-answers">
          {scenario.options.map((option, index) => (
            <button
              key={option}
              type="button"
              aria-pressed={selected === index}
              className={`p04e-answer ${
                selected === index
                  ? isCorrect
                    ? "p04e-answerCorrect"
                    : "p04e-answerWrong"
                  : ""
              }`}
              onClick={() => setSelected(index)}
            >
              <span>
                {String.fromCharCode(65 + index)}
              </span>

              {option}
            </button>
          ))}
        </div>

        {answered && (
          <div
            className={`p04e-feedback ${
              isCorrect
                ? "p04e-feedbackCorrect"
                : "p04e-feedbackWrong"
            }`}
            role="status"
          >
            {isCorrect ? (
              <CheckCircle2 size={19} />
            ) : (
              <Lightbulb size={19} />
            )}

            <p>
              <strong>
                {isCorrect ? "Correct!" : "Try again."}
              </strong>{" "}
              {isCorrect
                ? scenario.explanation
                : scenario.hint}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

// ============================================
// EXAMPLES PAGE
// ============================================

export default function Examples08() {
  const navigate = useNavigate();

  return (
    <div className="app">
      <div className="card p04e-page">

        {/* BACK BUTTON */}

        <button
          type="button"
          className="backButton"
          onClick={() => navigate("/project08/grammar")}
        >
          ← Back
        </button>

        <p className="p04e-projectLabel">
          PROJECT 08 / EXAMPLES
        </p>

        {/* HERO */}

        <header className="p04e-hero">
          <span className="p04e-pill">
            <Sparkles size={15} />
            WHAT HAVE YOU DONE?
          </span>

          <h1>Let's talk about experiences!</h1>

          <p>
            Have you ever tried something new?
            Have you finished an important task?
            Follow five everyday conversations
            and practise the{" "}
            <strong>Present Perfect</strong>{" "}
            with simple examples and quick checks.
          </p>

          <div className="p04e-tags">
            <span>5 situations</span>
            <span>Everyday life + work</span>
            <span>Quick checks</span>
          </div>
        </header>

        {/* PROGRESS */}

        <div
          className="p04e-progress"
          aria-label="Lesson step 2 of 3"
        >
          <span />
          <span className="p04e-progressActive" />
          <span />
        </div>

        <main className="p04e-content">
          <div className="p04e-intro">
            <span className="p04e-eyebrow">
              LET'S PUT GRAMMAR TO WORK
            </span>

            <h2>
              Five conversations. Real English.
            </h2>

            <p>
              Read each conversation, notice the
              Present Perfect forms, and choose
              the correct answer. You'll practise
              experiences, completed actions,
              and unfinished tasks.
            </p>
          </div>

          <div className="p04e-scenarios">
            {scenarios.map((scenario) => (
              <ScenarioCard
                key={scenario.number}
                scenario={scenario}
              />
            ))}
          </div>
        </main>

        {/* NEXT UP */}

        <div className="p04e-next">
          <img
            src="/natalia-examples.png"
            alt="Natalia introducing the practice activities"
            className="p04e-nextNatalia"
          />

          <div className="p04e-nextText">
            <span className="p04e-eyebrow">
              NEXT UP
            </span>

            <h2>Ready to practise?</h2>

            <p>
              You've explored five conversations.
              Now test your Present Perfect
              grammar skills with ten questions
              about everyday life and work.
            </p>

            <PrimaryButton
              onClick={() =>
                navigate("/project08/practice")
              }
            >
              Practice <ArrowRight size={18} />
            </PrimaryButton>
          </div>
        </div>

      </div>
    </div>
  );
}
