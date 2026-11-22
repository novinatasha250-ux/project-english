
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  CircleHelp,
  Lightbulb,
  Sparkles,
  X,
  Factory,
  Wrench,
  Clock3,
  ClipboardList,
  MessageCircleQuestion,
  AlertTriangle,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import "../styles/learn/lesson05.css";

// ============================================
// INTERACTIVE QUICK CHECK
// ============================================

function QuickCheck({
  number,
  question,
  options,
  correct,
  explanation,
  hint,
}) {
  const [selected, setSelected] = useState(null);

  const answered = selected !== null;
  const isCorrect = selected === correct;

  return (
    <div className="p05-check">
      <div className="p05-checkTop">
        <span className="p05-eyebrow">
          QUICK CHECK {number}
        </span>
        <CircleHelp size={19} />
      </div>

      <h3>{question}</h3>

      <div className="p05-options">
        {options.map((option, index) => (
          <button
            type="button"
            key={option}
            aria-pressed={selected === index}
            className={`p05-option ${
              selected === index
                ? isCorrect
                  ? "p05-optionCorrect"
                  : "p05-optionWrong"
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
          className={`p05-feedback ${
            isCorrect
              ? "p05-feedbackCorrect"
              : "p05-feedbackWrong"
          }`}
          role="status"
        >
          {isCorrect ? (
            <CheckCircle2 size={20} />
          ) : (
            <Lightbulb size={20} />
          )}

          <p>
            <strong>
              {isCorrect
                ? "Exactly!"
                : "Not quite. Try again!"}
            </strong>{" "}
            {isCorrect ? explanation : hint}
          </p>
        </div>
      )}
    </div>
  );
}

// ============================================
// INCIDENT TIMELINE
// ============================================

const timeline = [
  {
    time: "08:00",
    person: "Nikita",
    action: "started the machine",
  },
  {
    time: "09:15",
    person: "Alexander",
    action: "checked the temperature",
  },
  {
    time: "10:30",
    person: "Oksana",
    action: "heard a strange noise",
  },
  {
    time: "10:35",
    person: "Nikita",
    action: "stopped the machine",
  },
];

const mistakes = [
  [
    "Nikita start the machine yesterday.",
    "Nikita started the machine yesterday.",
  ],
  [
    "Oksana heared a strange noise.",
    "Oksana heard a strange noise.",
  ],
  [
    "The machine didn't worked.",
    "The machine didn't work.",
  ],
  [
    "Did Alexander checked the temperature?",
    "Did Alexander check the temperature?",
  ],
  [
    "What time the machine stopped?",
    "What time did the machine stop?",
  ],
];

// ============================================
// MAIN LESSON
// ============================================

export default function Learn07() {
  const navigate = useNavigate();

  return (
    <div className="app">
      <div className="card p05-page">

        {/* BACK BUTTON */}

        <button
          type="button"
          className="backButton"
          onClick={() => navigate("/project07")}
        >
          ← Back
        </button>

        <p className="p05-projectLabel">
          PROJECT 07 / GRAMMAR
        </p>

        {/* ====================================
            HERO
        ==================================== */}

        <header className="p05-hero">
          <div className="p05-heroText">
            <span className="p05-pill">
              <Sparkles size={15} />
              A2 GRAMMAR GUIDE
            </span>

            <h1>
              What{" "}
              <span>Went Wrong?</span>
            </h1>

            <p className="p05-heroLead">
              Yesterday, a machine stopped
              working at the factory.
              Natalia's engineering team
              needs to find out what happened.
              Learn how to describe past events,
              ask questions, and investigate
              a problem.
            </p>

            <div className="p05-heroTags">
              <span>Regular verbs + -ed</span>
              <span>Irregular verbs</span>
              <span>Did / Didn't</span>
            </div>
          </div>

          <img
            src="/natalia-grammar.png"
            alt="Natalia introducing the Past Simple"
            className="p05-heroNatalia"
          />
        </header>

        {/* PROGRESS */}

        <div
          className="p05-progress"
          aria-label="Lesson step 1 of 3"
        >
          <span className="p05-progressActive" />
          <span />
          <span />
        </div>

        <main className="p05-content">

          {/* ====================================
              SECTION 01 — WHAT HAPPENED?
          ==================================== */}

          <section className="p05-section">
            <div className="p05-sectionIntro">
              <span className="p05-eyebrow">
                01 / THE INCIDENT
              </span>

              <h2>What happened yesterday?</h2>

              <p>
                We use the{" "}
                <strong>Past Simple</strong>{" "}
                to talk about completed actions
                in the past.
              </p>
            </div>

            <div className="p05-decision">
              <strong>Factory incident report</strong>

              <p>
                Yesterday, the team{" "}
                <strong>started</strong> work
                at 8:00. Alexander{" "}
                <strong>checked</strong> the
                temperature. Later, Oksana{" "}
                <strong>heard</strong> a strange
                noise. Nikita{" "}
                <strong>stopped</strong> the machine.
              </p>
            </div>

            <div className="p05-formRows">
              {timeline.map((event) => (
                <div
                  className="p05-formRow"
                  key={event.time}
                >
                  <span className="p05-formIcon">
                    <Clock3 size={22} />
                  </span>

                  <div>
                    <span className="p05-formLabel">
                      {event.time}
                    </span>

                    <h3>{event.person}</h3>

                    <p>{event.action}.</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p05-note">
              <Lightbulb size={21} />

              <p>
                <strong>Remember:</strong>{" "}
                We often use the Past Simple
                with <em>yesterday</em>,{" "}
                <em>last week</em>,{" "}
                <em>two days ago</em>, or
                a specific past time.
              </p>
            </div>

            <QuickCheck
              number="01"
              question="Yesterday, Nikita ___ the machine at 8:00."
              options={[
                "start",
                "started",
                "starts",
              ]}
              correct={1}
              explanation="Started is the Past Simple form of start."
              hint="The action happened yesterday. Use the past form."
            />
          </section>

          {/* ====================================
              SECTION 02 — REGULAR VERBS
          ==================================== */}

          <section className="p05-section">
            <div className="p05-sectionIntro">
              <span className="p05-eyebrow">
                02 / REGULAR VERBS
              </span>

              <h2>Add -ed</h2>

              <p>
                Most regular verbs take{" "}
                <strong>-ed</strong> in the
                Past Simple.
              </p>
            </div>

            <div className="p05-ruleGrid">
              <article className="p05-ruleCard">
                <span className="p05-ruleBadge">
                  + ED
                </span>

                <h3>check → checked</h3>

                <p>
                  Alexander{" "}
                  <strong>checked</strong>{" "}
                  the temperature.
                </p>

                <p>
                  start → started
                  <br />
                  work → worked
                </p>
              </article>

              <article className="p05-ruleCard">
                <span className="p05-ruleBadge">
                  + D
                </span>

                <h3>close → closed</h3>

                <p>
                  When a verb ends in{" "}
                  <strong>-e</strong>, add{" "}
                  <strong>-d</strong>.
                </p>

                <p>
                  arrive → arrived
                  <br />
                  change → changed
                </p>
              </article>

              <article className="p05-ruleCard">
                <span className="p05-ruleBadge">
                  Y → IED
                </span>

                <h3>try → tried</h3>

                <p>
                  After a consonant + y,
                  change <strong>y</strong>{" "}
                  to <strong>i</strong>.
                </p>

                <p>
                  carry → carried
                  <br />
                  study → studied
                </p>
              </article>
            </div>

            <div className="p05-note">
              <Lightbulb size={21} />

              <p>
                <strong>Spelling tip:</strong>{" "}
                Some short verbs double the
                final consonant:{" "}
                <em>stop → stopped</em>,{" "}
                <em>plan → planned</em>.
                But <em>play → played</em>.
              </p>
            </div>

            <QuickCheck
              number="02"
              question="Nikita ___ the machine when he heard the noise."
              options={[
                "stoped",
                "stopped",
                "stopt",
              ]}
              correct={1}
              explanation="Stop doubles the final p before -ed: stopped."
              hint="Stop is a short consonant-vowel-consonant verb."
            />
          </section>

          {/* ====================================
              SECTION 03 — IRREGULAR VERBS
          ==================================== */}

          <section className="p05-section">
            <div className="p05-sectionIntro">
              <span className="p05-eyebrow">
                03 / IRREGULAR VERBS
              </span>

              <h2>Some verbs change completely</h2>

              <p>
                Irregular verbs do not follow
                the usual <strong>-ed</strong>{" "}
                rule. Learn their past forms.
              </p>
            </div>

            <div className="p05-formRows">
              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <Factory size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    PRODUCTION
                  </span>

                  <h3>go → went</h3>

                  <p>
                    Alexander{" "}
                    <strong>went</strong>{" "}
                    to the factory yesterday.
                  </p>
                </div>
              </div>

              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <AlertTriangle size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    PROBLEM
                  </span>

                  <h3>hear → heard</h3>

                  <p>
                    Oksana{" "}
                    <strong>heard</strong>{" "}
                    a strange noise.
                  </p>
                </div>
              </div>

              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <Wrench size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    MAINTENANCE
                  </span>

                  <h3>find → found</h3>

                  <p>
                    The engineer{" "}
                    <strong>found</strong>{" "}
                    a loose part.
                  </p>
                </div>
              </div>
            </div>

            <div className="p05-tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>Base verb</th>
                    <th>Past Simple</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>go</td>
                    <td>went</td>
                  </tr>
                  <tr>
                    <td>hear</td>
                    <td>heard</td>
                  </tr>
                  <tr>
                    <td>find</td>
                    <td>found</td>
                  </tr>
                  <tr>
                    <td>see</td>
                    <td>saw</td>
                  </tr>
                  <tr>
                    <td>have</td>
                    <td>had</td>
                  </tr>
                  <tr>
                    <td>make</td>
                    <td>made</td>
                  </tr>
                  <tr>
                    <td>take</td>
                    <td>took</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <QuickCheck
              number="03"
              question="Oksana ___ a strange noise at 10:30."
              options={[
                "heared",
                "heard",
                "hear",
              ]}
              correct={1}
              explanation="Hear is irregular: hear → heard."
              hint="Hear doesn't take -ed. Its past form is irregular."
            />
          </section>

          {/* ====================================
              SECTION 04 — NEGATIVES
          ==================================== */}

          <section className="p05-section">
            <div className="p05-sectionIntro">
              <span className="p05-eyebrow">
                04 / NEGATIVE SENTENCES
              </span>

              <h2>Use didn't + base verb</h2>

              <p>
                To say something did not
                happen, use{" "}
                <strong>didn't</strong> +
                the base form of the verb.
              </p>
            </div>

            <div className="p05-questionGrid">
              <div className="p05-questionCard">
                <span className="p05-formLabel">
                  POSITIVE
                </span>

                <h3>The machine worked.</h3>

                <p>
                  The action happened
                  in the past.
                </p>
              </div>

              <div className="p05-questionCard">
                <span className="p05-formLabel">
                  NEGATIVE
                </span>

                <h3>The machine didn't work.</h3>

                <p>
                  Use <strong>didn't</strong>{" "}
                  + <strong>work</strong>,
                  not <em>worked</em>.
                </p>
              </div>
            </div>

            <div className="p05-note">
              <Lightbulb size={21} />

              <p>
                <strong>Pattern:</strong>{" "}
                Subject + <strong>didn't</strong>{" "}
                + base verb.
                <br />
                <em>
                  Nikita didn't repair
                  the machine yesterday.
                </em>
              </p>
            </div>

            <QuickCheck
              number="04"
              question="The engineer ___ the problem yesterday."
              options={[
                "didn't found",
                "didn't find",
                "doesn't found",
              ]}
              correct={1}
              explanation="After didn't, use the base form: find."
              hint="Didn't already shows the past. Don't change the main verb."
            />
          </section>

          {/* ====================================
              SECTION 05 — QUESTIONS
          ==================================== */}

          <section className="p05-section">
            <div className="p05-sectionIntro">
              <span className="p05-eyebrow">
                05 / QUESTIONS
              </span>

              <h2>Did you check the machine?</h2>

              <p>
                To ask about past actions,
                use <strong>Did</strong> +
                subject + base verb.
              </p>
            </div>

            <div className="p05-formRows">
              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <MessageCircleQuestion size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    YES / NO QUESTION
                  </span>

                  <h3>Did you check the machine?</h3>

                  <p>
                    Yes, I did.
                    <br />
                    No, I didn't.
                  </p>
                </div>
              </div>

              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <Clock3 size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    WHEN / WHAT TIME
                  </span>

                  <h3>
                    When did the machine stop?
                  </h3>

                  <p>
                    It stopped at 10:35.
                  </p>
                </div>
              </div>

              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <ClipboardList size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    WHAT / WHERE
                  </span>

                  <h3>What did you find?</h3>

                  <p>
                    I found a loose part.
                  </p>
                </div>
              </div>
            </div>

            <div className="p05-note">
              <Lightbulb size={21} />

              <p>
                <strong>Question pattern:</strong>{" "}
                (Question word) +{" "}
                <strong>did</strong> + subject +
                base verb?
                <br />
                <em>
                  Why did the machine stop?
                </em>
              </p>
            </div>

            <QuickCheck
              number="05"
              question="___ Nikita stop the machine?"
              options={[
                "Did",
                "Does",
                "Was",
              ]}
              correct={0}
              explanation="Use Did + subject + base verb for Past Simple questions."
              hint="You're asking about a completed past action."
            />
          </section>

          {/* ====================================
              SECTION 06 — COMMON MISTAKES
          ==================================== */}

          <section className="p05-section">
            <div className="p05-sectionIntro">
              <span className="p05-eyebrow">
                06 / COMMON MISTAKES
              </span>

              <h2>Watch out for these!</h2>

              <p>
                These are common mistakes
                when using the Past Simple.
              </p>
            </div>

            <div className="p05-mistakes">
              {mistakes.map(([wrong, right]) => (
                <div
                  className="p05-mistake"
                  key={wrong}
                >
                  <p>
                    <X size={18} />
                    {wrong}
                  </p>

                  <p>
                    <Check size={18} />
                    {right}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ====================================
              GRAMMAR SUMMARY
          ==================================== */}

          <section className="p05-summary">
            <span className="p05-eyebrow">
              YOUR GRAMMAR CHEAT SHEET
            </span>

            <h2>At a glance</h2>

            <div className="p05-tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>Form</th>
                    <th>Pattern</th>
                    <th>Example</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>Positive</td>
                    <td>Subject + past verb</td>
                    <td>Nikita stopped the machine.</td>
                  </tr>

                  <tr>
                    <td>Negative</td>
                    <td>Subject + didn't + base verb</td>
                    <td>He didn't repair it.</td>
                  </tr>

                  <tr>
                    <td>Question</td>
                    <td>Did + subject + base verb?</td>
                    <td>Did he check it?</td>
                  </tr>

                  <tr>
                    <td>Wh-question</td>
                    <td>Wh-word + did + subject + base verb?</td>
                    <td>When did it stop?</td>
                  </tr>

                  <tr>
                    <td>Short answer</td>
                    <td>Yes, ... did. / No, ... didn't.</td>
                    <td>Yes, he did.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p05-note">
              <Lightbulb size={21} />

              <p>
                <strong>One important exception:</strong>{" "}
                The verb <em>be</em> uses{" "}
                <strong>was / were</strong>.
                For example:{" "}
                <em>The machine was noisy.</em>{" "}
                / <em>Was the machine noisy?</em>
              </p>
            </div>
          </section>

        </main>

        {/* ====================================
            NEXT UP
        ==================================== */}

        <div className="p05-next">
          <img
            src="/natalia-examples.png"
            alt="Natalia introducing the investigation"
            className="p05-nextNatalia"
          />

          <div className="p05-nextText">
            <span className="p05-eyebrow">
              NEXT UP
            </span>

            <h2>Let's investigate!</h2>

            <p>
              Natalia, Oksana, Alexander,
              and Nikita need to reconstruct
              the incident. Read their
              conversations and discover
              what happened at the factory.
            </p>

            <PrimaryButton
              onClick={() =>
                navigate("/project07/examples")
              }
            >
              Examples
              <ArrowRight size={18} />
            </PrimaryButton>
          </div>
        </div>

      </div>
    </div>
  );
}
