
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Lightbulb,
  Search,
  Sparkles,
  Wrench,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import "../styles/learn/examples04.css";

// ============================================
// PROJECT 07 — PAST SIMPLE
// WHAT WENT WRONG?
// ============================================

const scenarios = [
  {
    number: "01",
    label: "THE MORNING SHIFT",
    title: "Everything started normally",
    icon: Clock3,
    color: "purple",

    dialogue: [
      {
        speaker: "Natalia",
        text: "Nikita, what time did you start the machine yesterday?",
      },
      {
        speaker: "Nikita",
        text: "I started it at 8:00. Everything worked normally.",
      },
      {
        speaker: "Natalia",
        text: "And did you check the control panel?",
      },
      {
        speaker: "Nikita",
        text: "Yes, I did. I checked it before starting production.",
      },
    ],

    focus: "start → started / work → worked / check → checked",

    note:
      "We use the Past Simple for completed past actions. Most regular verbs take -ed. In questions, use did + base verb.",

    question:
      "Complete: Nikita ___ the machine at 8:00 yesterday.",

    options: [
      "start",
      "started",
      "did started",
    ],

    correct: 1,

    explanation:
      "Started is the Past Simple form of the regular verb start.",

    hint:
      "This is a positive sentence about yesterday. Use the past form.",
  },

  {
    number: "02",
    label: "THE FIRST WARNING",
    title: "Something wasn't right",
    icon: AlertTriangle,
    color: "teal",

    dialogue: [
      {
        speaker: "Natalia",
        text: "Alexander, did you notice anything unusual?",
      },
      {
        speaker: "Alexander",
        text: "I checked the temperature at 9:15. It was normal.",
      },
      {
        speaker: "Oksana",
        text: "But at 10:30, I heard a strange noise near the motor.",
      },
      {
        speaker: "Natalia",
        text: "Did you see any warning lights?",
      },
      {
        speaker: "Oksana",
        text: "No, I didn't. I only heard the noise.",
      },
    ],

    focus: "hear → heard / see → saw / be → was, were",

    note:
      "Some verbs are irregular: hear becomes heard, and see becomes saw. The past form of be is was or were. We don't use did to form questions with was/were.",

    question:
      "Complete: Oksana ___ a strange noise at 10:30.",

    options: [
      "heared",
      "heard",
      "did heard",
    ],

    correct: 1,

    explanation:
      "Hear is an irregular verb. Its Past Simple form is heard.",

    hint:
      "Hear doesn't follow the regular -ed rule.",
  },

  {
    number: "03",
    label: "THE MACHINE STOPPED",
    title: "What happened next?",
    icon: Wrench,
    color: "purple",

    dialogue: [
      {
        speaker: "Natalia",
        text: "Nikita, what did you do when Oksana reported the noise?",
      },
      {
        speaker: "Nikita",
        text: "I stopped the machine at 10:35 and called Alexander.",
      },
      {
        speaker: "Alexander",
        text: "I went to the production area and inspected the motor.",
      },
      {
        speaker: "Natalia",
        text: "Did you restart the machine?",
      },
      {
        speaker: "Alexander",
        text: "No, we didn't. We waited until it was safe.",
      },
    ],

    focus:
      "stop → stopped / call → called / go → went",

    note:
      "Stop doubles the final p before -ed. Go is irregular: went. After did or didn't, always use the base form of the main verb.",

    question:
      "Complete: Alexander ___ to the production area.",

    options: [
      "goed",
      "went",
      "did went",
    ],

    correct: 1,

    explanation:
      "The Past Simple form of go is went.",

    hint:
      "Go is an irregular verb. It doesn't take -ed.",
  },

  {
    number: "04",
    label: "FINDING THE CAUSE",
    title: "What did the engineers find?",
    icon: Search,
    color: "teal",

    dialogue: [
      {
        speaker: "Natalia",
        text: "Alexander, did you find the problem?",
      },
      {
        speaker: "Alexander",
        text: "Yes. I found a loose part near the motor.",
      },
      {
        speaker: "Oksana",
        text: "Did the motor overheat?",
      },
      {
        speaker: "Alexander",
        text: "No, it didn't. The temperature was normal.",
      },
      {
        speaker: "Nikita",
        text: "So the problem wasn't the temperature?",
      },
      {
        speaker: "Alexander",
        text: "That's right. We found a loose part, but we still need to check whether it caused the noise.",
      },
    ],

    focus:
      "find → found / didn't + base verb / wasn't",

    note:
      "Use didn't + base verb to describe an action that didn't happen. Use wasn't or weren't for negative sentences with be. Finding a loose part doesn't automatically prove it caused the problem.",

    question:
      "Complete: The motor ___ overheat.",

    options: [
      "didn't",
      "didn't overheated",
      "wasn't",
    ],

    correct: 0,

    explanation:
      "The complete sentence is: The motor didn't overheat.",

    hint:
      "Use didn't before the base verb overheat.",
  },

  {
    number: "05",
    label: "THE INCIDENT REPORT",
    title: "Can we reconstruct the incident?",
    icon: ClipboardCheck,
    color: "purple",

    dialogue: [
      {
        speaker: "Natalia",
        text: "Let's prepare the incident report. When did production start?",
      },
      {
        speaker: "Nikita",
        text: "It started at 8:00.",
      },
      {
        speaker: "Natalia",
        text: "What happened at 10:30?",
      },
      {
        speaker: "Oksana",
        text: "I heard a strange noise near the motor.",
      },
      {
        speaker: "Natalia",
        text: "And when did the machine stop?",
      },
      {
        speaker: "Nikita",
        text: "I stopped it at 10:35.",
      },
      {
        speaker: "Alexander",
        text: "Later, I found a loose part. We didn't restart the machine because we needed to investigate the problem.",
      },
    ],

    focus:
      "When did...? / What happened...? / didn't + base verb",

    note:
      "Use When did + subject + base verb to ask about time. What happened? is different: what is the subject, so we don't need did. In a report, describe events in chronological order.",

    question:
      "Choose the correct question about the time the machine stopped.",

    options: [
      "When the machine stopped?",
      "When did the machine stopped?",
      "When did the machine stop?",
    ],

    correct: 2,

    explanation:
      "Use When + did + subject + base verb: When did the machine stop?",

    hint:
      "After did, use stop, not stopped.",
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

      {/* WORKPLACE CONVERSATION */}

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

export default function Examples07() {
  const navigate = useNavigate();

  return (
    <div className="app">
      <div className="card p04e-page">

        {/* BACK BUTTON */}

        <button
          type="button"
          className="backButton"
          onClick={() => navigate("/project07/grammar")}
        >
          ← Back
        </button>

        <p className="p04e-projectLabel">
          PROJECT 07 / EXAMPLES
        </p>

        {/* HERO */}

        <header className="p04e-hero">
          <span className="p04e-pill">
            <Sparkles size={15} />
            WHAT WENT WRONG?
          </span>

          <h1>What happened at the factory?</h1>

          <p>
            Yesterday, a machine stopped working.
            Natalia, Oksana, Alexander, and Nikita
            are investigating the incident.
            Follow their conversations and practise{" "}
            <strong>Past Simple</strong> verbs,
            negatives, and questions.
          </p>

          <div className="p04e-tags">
            <span>5 situations</span>
            <span>Workplace investigation</span>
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
              Five conversations. One investigation.
            </h2>

            <p>
              Read each conversation, notice the
              Past Simple forms, and choose the
              correct answer. Follow the evidence
              to reconstruct the incident.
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

            <h2>Ready to investigate?</h2>

            <p>
              You've reconstructed the incident.
              Now test your Past Simple grammar
              skills with ten questions about
              the factory investigation.
            </p>

            <PrimaryButton
              onClick={() =>
                navigate("/project07/practice")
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
