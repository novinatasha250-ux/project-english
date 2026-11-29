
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
  BriefcaseBusiness,
  Plane,
  FileCheck2,
  MessageCircleQuestion,
  Clock3,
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
// COMMON MISTAKES
// ============================================

const mistakes = [
  [
    "I have finish the report.",
    "I have finished the report.",
  ],
  [
    "She have visited Italy.",
    "She has visited Italy.",
  ],
  [
    "Have you ever went abroad?",
    "Have you ever been abroad?",
  ],
  [
    "I haven't saw this film.",
    "I haven't seen this film.",
  ],
  [
    "Did you ever been to London?",
    "Have you ever been to London?",
  ],
];

// ============================================
// MAIN LESSON
// ============================================

export default function Learn08() {
  const navigate = useNavigate();

  return (
    <div className="app">
      <div className="card p05-page">

        {/* BACK BUTTON */}

        <button
          type="button"
          className="backButton"
          onClick={() => navigate("/project08")}
        >
          ← Back
        </button>

        <p className="p05-projectLabel">
          PROJECT 08 / GRAMMAR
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
              What Have{" "}
              <span>You Done?</span>
            </h1>

            <p className="p05-heroLead">
              Have you ever travelled abroad?
              Have you finished an important
              project? Have you tried something
              new? Learn how to talk about your
              experiences and things you have done
              using the Present Perfect.
            </p>

            <div className="p05-heroTags">
              <span>Have / Has</span>
              <span>Past participles</span>
              <span>Ever / Never</span>
            </div>
          </div>

          <img
            src="/natalia-grammar.png"
            alt="Natalia introducing Present Perfect"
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
              SECTION 01 — INTRODUCTION
          ==================================== */}

          <section className="p05-section">
            <div className="p05-sectionIntro">
              <span className="p05-eyebrow">
                01 / INTRODUCTION
              </span>

              <h2>What have you done?</h2>

              <p>
                We use the{" "}
                <strong>Present Perfect</strong>{" "}
                to talk about experiences and
                completed actions that are
                connected to the present.
              </p>
            </div>

            <div className="p05-decision">
              <strong>Imagine these situations</strong>

              <p>
                Natalia has visited Singapore.
                Alexander has finished a drawing.
                Oksana has tried Japanese food.
                Nikita has bought a new laptop.
              </p>
            </div>

            <div className="p05-formRows">
              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <Plane size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    LIFE EXPERIENCE
                  </span>

                  <h3>I've visited Singapore.</h3>

                  <p>
                    This is something I have
                    experienced in my life.
                    The exact time isn't important.
                  </p>
                </div>
              </div>

              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <FileCheck2 size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    COMPLETED ACTION
                  </span>

                  <h3>I've finished the report.</h3>

                  <p>
                    The report is ready now.
                    The result is important.
                  </p>
                </div>
              </div>
            </div>

            <div className="p05-note">
              <Lightbulb size={21} />

              <p>
                <strong>Remember:</strong>{" "}
                With Present Perfect, we often
                focus on the experience or result,
                not exactly when something happened.
              </p>
            </div>

            <QuickCheck
              number="01"
              question="Which sentence talks about a life experience?"
              options={[
                "I visited Italy in 2022.",
                "I have visited Italy.",
                "I visit Italy every year.",
              ]}
              correct={1}
              explanation="Present Perfect can describe a life experience without saying when it happened."
              hint="Look for have + past participle."
            />
          </section>

          {/* ====================================
              SECTION 02 — FORM
          ==================================== */}

          <section className="p05-section">
            <div className="p05-sectionIntro">
              <span className="p05-eyebrow">
                02 / THE FORM
              </span>

              <h2>Have / Has + past participle</h2>

              <p>
                To make the Present Perfect,
                use <strong>have</strong> or{" "}
                <strong>has</strong> and the
                third form of the verb.
              </p>
            </div>

            <div className="p05-ruleGrid">
              <article className="p05-ruleCard">
                <span className="p05-ruleBadge">
                  HAVE
                </span>

                <h3>I / You / We / They</h3>

                <p>
                  I <strong>have finished</strong>{" "}
                  my homework.
                </p>

                <p>
                  We have visited Moscow.
                </p>
              </article>

              <article className="p05-ruleCard">
                <span className="p05-ruleBadge">
                  HAS
                </span>

                <h3>He / She / It</h3>

                <p>
                  She <strong>has finished</strong>{" "}
                  the report.
                </p>

                <p>
                  He has visited London.
                </p>
              </article>

              <article className="p05-ruleCard">
                <span className="p05-ruleBadge">
                  SHORT FORMS
                </span>

                <h3>I've / She's / We've</h3>

                <p>
                  I have → I've
                </p>

                <p>
                  She has → She's
                </p>

                <p>
                  We have → We've
                </p>
              </article>
            </div>

            <div className="p05-note">
              <Lightbulb size={21} />

              <p>
                <strong>Formula:</strong>{" "}
                Subject + have/has + past participle.
                <br />
                <em>
                  They have completed the project.
                </em>
              </p>
            </div>

            <QuickCheck
              number="02"
              question="Oksana ___ finished the drawing."
              options={[
                "have",
                "has",
                "is",
              ]}
              correct={1}
              explanation="Use has with he, she, and it."
              hint="Oksana = she."
            />
          </section>

          {/* ====================================
              SECTION 03 — PAST PARTICIPLES
          ==================================== */}

          <section className="p05-section">
            <div className="p05-sectionIntro">
              <span className="p05-eyebrow">
                03 / PAST PARTICIPLES
              </span>

              <h2>The third form of the verb</h2>

              <p>
                The Present Perfect uses the{" "}
                <strong>past participle</strong>.
                For regular verbs, it usually
                ends in <strong>-ed</strong>.
                Irregular verbs have special forms.
              </p>
            </div>

            <div className="p05-questionGrid">
              <div className="p05-questionCard">
                <span className="p05-formLabel">
                  REGULAR VERBS
                </span>

                <h3>work → worked → worked</h3>

                <p>
                  I've <strong>worked</strong>{" "}
                  on this project.
                </p>
              </div>

              <div className="p05-questionCard">
                <span className="p05-formLabel">
                  IRREGULAR VERBS
                </span>

                <h3>go → went → gone</h3>

                <p>
                  She's <strong>gone</strong>{" "}
                  home.
                </p>
              </div>
            </div>

            <div className="p05-tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>Base verb</th>
                    <th>Past Simple</th>
                    <th>Past participle</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>finish</td>
                    <td>finished</td>
                    <td>finished</td>
                  </tr>
                  <tr>
                    <td>visit</td>
                    <td>visited</td>
                    <td>visited</td>
                  </tr>
                  <tr>
                    <td>go</td>
                    <td>went</td>
                    <td>gone</td>
                  </tr>
                  <tr>
                    <td>be</td>
                    <td>was / were</td>
                    <td>been</td>
                  </tr>
                  <tr>
                    <td>see</td>
                    <td>saw</td>
                    <td>seen</td>
                  </tr>
                  <tr>
                    <td>do</td>
                    <td>did</td>
                    <td>done</td>
                  </tr>
                  <tr>
                    <td>eat</td>
                    <td>ate</td>
                    <td>eaten</td>
                  </tr>
                  <tr>
                    <td>write</td>
                    <td>wrote</td>
                    <td>written</td>
                  </tr>
                  <tr>
                    <td>buy</td>
                    <td>bought</td>
                    <td>bought</td>
                  </tr>
                  <tr>
                    <td>make</td>
                    <td>made</td>
                    <td>made</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p05-note">
              <Lightbulb size={21} />

              <p>
                <strong>Important:</strong>{" "}
                Past Simple and past participle
                are not always the same.
                <br />
                <em>
                  I saw the film yesterday.
                </em>
                <br />
                <em>
                  I've seen the film.
                </em>
              </p>
            </div>

            <QuickCheck
              number="03"
              question="I've ___ this film before."
              options={[
                "saw",
                "see",
                "seen",
              ]}
              correct={2}
              explanation="The past participle of see is seen."
              hint="Remember: see → saw → seen."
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

              <h2>Haven't / Hasn't</h2>

              <p>
                To say that something has not
                happened, use{" "}
                <strong>haven't</strong> or{" "}
                <strong>hasn't</strong> +
                past participle.
              </p>
            </div>

            <div className="p05-questionGrid">
              <div className="p05-questionCard">
                <span className="p05-formLabel">
                  POSITIVE
                </span>

                <h3>I've finished the report.</h3>

                <p>
                  The report is ready.
                </p>
              </div>

              <div className="p05-questionCard">
                <span className="p05-formLabel">
                  NEGATIVE
                </span>

                <h3>I haven't finished the report.</h3>

                <p>
                  The report isn't ready.
                </p>
              </div>
            </div>

            <div className="p05-formRows">
              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <BriefcaseBusiness size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    HAVEN'T
                  </span>

                  <h3>We haven't sent the email.</h3>

                  <p>
                    I / You / We / They + haven't
                    + past participle.
                  </p>
                </div>
              </div>

              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <FileCheck2 size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    HASN'T
                  </span>

                  <h3>He hasn't checked the drawing.</h3>

                  <p>
                    He / She / It + hasn't
                    + past participle.
                  </p>
                </div>
              </div>
            </div>

            <QuickCheck
              number="04"
              question="Nikita ___ completed the task."
              options={[
                "haven't",
                "hasn't",
                "didn't",
              ]}
              correct={1}
              explanation="Nikita = he, so use hasn't + completed."
              hint="Use the negative form of has."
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

              <h2>Have you ever...?</h2>

              <p>
                To ask about experiences,
                put <strong>Have</strong> or{" "}
                <strong>Has</strong> before
                the subject.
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

                  <h3>Have you visited Japan?</h3>

                  <p>
                    Yes, I have.
                    <br />
                    No, I haven't.
                  </p>
                </div>
              </div>

              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <Plane size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    EVER
                  </span>

                  <h3>Have you ever been abroad?</h3>

                  <p>
                    Ever means "at any time
                    in your life".
                  </p>
                </div>
              </div>

              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <CheckCircle2 size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    NEVER
                  </span>

                  <h3>I've never tried sushi.</h3>

                  <p>
                    Never means "not at any
                    time in my life".
                  </p>
                </div>
              </div>
            </div>

            <div className="p05-note">
              <Lightbulb size={21} />

              <p>
                <strong>Question pattern:</strong>{" "}
                Have / Has + subject + ever
                + past participle?
                <br />
                <em>
                  Has she ever travelled abroad?
                </em>
              </p>
            </div>

            <QuickCheck
              number="05"
              question="___ you ever eaten Thai food?"
              options={[
                "Did",
                "Have",
                "Has",
              ]}
              correct={1}
              explanation="Use Have you ever + past participle."
              hint="The subject is you. Start with Have."
            />
          </section>

          {/* ====================================
              SECTION 06 — JUST / ALREADY / YET
          ==================================== */}

          <section className="p05-section">
            <div className="p05-sectionIntro">
              <span className="p05-eyebrow">
                06 / USEFUL TIME WORDS
              </span>

              <h2>Just, already, yet</h2>

              <p>
                These words help us talk about
                recent actions and tasks.
              </p>
            </div>

            <div className="p05-formRows">
              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <Clock3 size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    JUST — A SHORT TIME AGO
                  </span>

                  <h3>I've just finished lunch.</h3>

                  <p>
                    The action happened very recently.
                  </p>
                </div>
              </div>

              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <CheckCircle2 size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    ALREADY — BEFORE NOW
                  </span>

                  <h3>She's already sent the email.</h3>

                  <p>
                    The action is complete,
                    perhaps earlier than expected.
                  </p>
                </div>
              </div>

              <div className="p05-formRow">
                <span className="p05-formIcon">
                  <MessageCircleQuestion size={22} />
                </span>

                <div>
                  <span className="p05-formLabel">
                    YET — UNTIL NOW
                  </span>

                  <h3>Have you finished yet?</h3>

                  <p>
                    No, I haven't finished yet.
                    <br />
                    We often use yet in questions
                    and negative sentences.
                  </p>
                </div>
              </div>
            </div>

            <div className="p05-note">
              <Lightbulb size={21} />

              <p>
                <strong>Word position:</strong>{" "}
                Just and already usually go
                between have/has and the
                past participle. Yet usually
                goes at the end.
              </p>
            </div>

            <QuickCheck
              number="06"
              question="Have you finished the report ___?"
              options={[
                "yet",
                "just",
                "never",
              ]}
              correct={0}
              explanation="Yet commonly goes at the end of Present Perfect questions."
              hint="Choose the word we use to ask if something is complete now."
            />
          </section>

          {/* ====================================
              SECTION 07 — COMMON MISTAKES
          ==================================== */}

          <section className="p05-section">
            <div className="p05-sectionIntro">
              <span className="p05-eyebrow">
                07 / COMMON MISTAKES
              </span>

              <h2>Watch out for these!</h2>

              <p>
                Here are some common mistakes
                when learning the Present Perfect.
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
                    <td>Subject + have/has + V3</td>
                    <td>I've finished the report.</td>
                  </tr>

                  <tr>
                    <td>Negative</td>
                    <td>Subject + haven't/hasn't + V3</td>
                    <td>She hasn't finished.</td>
                  </tr>

                  <tr>
                    <td>Question</td>
                    <td>Have/Has + subject + V3?</td>
                    <td>Have you visited Japan?</td>
                  </tr>

                  <tr>
                    <td>Short answer</td>
                    <td>Yes, ... have/has. / No, ... haven't/hasn't.</td>
                    <td>Yes, I have.</td>
                  </tr>

                  <tr>
                    <td>Experience</td>
                    <td>Have/Has + subject + ever + V3?</td>
                    <td>Have you ever flown abroad?</td>
                  </tr>

                  <tr>
                    <td>Recent action</td>
                    <td>Have/Has + just + V3</td>
                    <td>I've just arrived.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p05-note">
              <Lightbulb size={21} />

              <p>
                <strong>Present Perfect vs Past Simple:</strong>{" "}
                We use Past Simple when we say
                exactly when something happened.
                <br />
                <em>
                  I visited Japan in 2023.
                </em>
                <br />
                <em>
                  I've visited Japan.
                </em>
                <br />
                In the second sentence, the
                experience is important, not
                the exact time.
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
            alt="Natalia introducing the examples"
            className="p05-nextNatalia"
          />

          <div className="p05-nextText">
            <span className="p05-eyebrow">
              NEXT UP
            </span>

            <h2>Let's talk about experiences!</h2>

            <p>
              Read short conversations about
              travel, everyday life, and
              completed tasks. See how people
              use the Present Perfect in
              real situations.
            </p>

            <PrimaryButton
              onClick={() =>
                navigate("/project08/examples")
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
