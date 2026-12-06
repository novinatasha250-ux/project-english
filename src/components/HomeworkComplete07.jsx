
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FilePenLine,
  FileSearch,
  MessageSquareText,
  PartyPopper,
  Sparkles,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import { markProjectPartComplete } from "../utils/projectProgress";

import "../styles/learn/homework-complete03.css";

// ============================================
// PROJECT 07 — HOMEWORK COMPLETE
// WHAT WENT WRONG?
// ============================================

const activities = [
  {
    title: "The Missing Drawing",
    description:
      "Investigating what happened to drawing P-204",
    icon: FileSearch,
  },
  {
    title: "The Client's Comments",
    description:
      "Understanding the client's requests and reviewing the team's actions",
    icon: MessageSquareText,
  },
  {
    title: "The Project Update",
    description:
      "Correcting Past Simple mistakes in an engineering project report",
    icon: ClipboardCheck,
  },
  {
    title: "Your Final Project Update",
    description:
      "Writing an email to the project manager about yesterday's work",
    icon: FilePenLine,
  },
];

export default function HomeworkComplete07() {
  const navigate = useNavigate();

  const studentName =
    sessionStorage
      .getItem("project07StudentName")
      ?.trim() || "";

  const submitted =
    sessionStorage.getItem("project07Submitted") === "true";

  // ============================================
  // SAVE HOMEWORK COMPLETION
  // Only after the final writing submission.
  // ============================================

  useEffect(() => {
    if (submitted) {
      markProjectPartComplete(7, "homework");
    }
  }, [submitted]);

  // ============================================
  // PREVENT ACCESS BEFORE SUBMISSION
  // ============================================

  if (!submitted) {
    return (
      <main className="hw03CompletePage">
        <div className="hw03CompleteGate">
          <h1>Almost there!</h1>

          <p>
            Complete and send your final project
            update to finish Project 07.
          </p>

          <PrimaryButton
            onClick={() =>
              navigate("/project07/homework/final")
            }
          >
            Go to final writing
            <ArrowRight size={19} />
          </PrimaryButton>
        </div>
      </main>
    );
  }

  return (
    <main className="hw03CompletePage">
      <div className="hw03CompleteContainer">

        {/* CELEBRATION */}

        <section className="hw03CompleteHero">
          <div
            className="hw03CompleteDecoration hw03CompleteDecorationOne"
          />
          <div
            className="hw03CompleteDecoration hw03CompleteDecorationTwo"
          />

          <div className="hw03CompleteImageWrap">
            <span className="hw03CompleteSparkle hw03CompleteSparkleLeft">
              ✦
            </span>

            <img
              src="/natalia-celebrating.png"
              alt="Natalia celebrating"
              className="hw03CompleteNatalia"
            />

            <span className="hw03CompleteSparkle hw03CompleteSparkleRight">
              ✨
            </span>
          </div>

          <div className="hw03CompleteBadge">
            <PartyPopper size={18} />
            PROJECT 07 COMPLETED
          </div>

          <h1>
            Amazing work
            {studentName ? `, ${studentName}` : ""}!
          </h1>

          <p className="hw03CompleteHeroSubtitle">
            You've completed What Went Wrong?
            and practised discussing past events,
            investigating problems, and writing
            project updates in English.
          </p>

          <div className="hw03CompleteStatus">
            <CheckCircle2 size={21} />
            Homework submission request sent
          </div>
        </section>

        {/* ACTIVITIES */}

        <section className="hw03CompleteSection">
          <div className="hw03CompleteSectionHeading">
            <span>YOUR LEARNING JOURNEY</span>

            <h2>Four activities completed!</h2>

            <p>
              Here's what you've worked on in Project 07.
            </p>
          </div>

          <div className="hw03CompleteActivityGrid">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div
                  className="hw03CompleteActivity"
                  key={activity.title}
                >
                  <div className="hw03CompleteActivityIcon">
                    <Icon size={25} />
                  </div>

                  <div className="hw03CompleteActivityText">
                    <span className="hw03CompleteActivityNumber">
                      ACTIVITY{" "}
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>{activity.title}</h3>
                    <p>{activity.description}</p>
                  </div>

                  <CheckCircle2
                    size={23}
                    className="hw03CompleteActivityCheck"
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* LEARNING SUMMARY */}

        <section className="hw03CompleteLearning">
          <div className="hw03CompleteLearningIcon">
            <Sparkles size={27} />
          </div>

          <span>LOOK WHAT YOU CAN DO!</span>

          <h2>
            You can explain what happened
            and describe how your team solved
            a problem.
          </h2>

          <p>
            You've practised discussing completed
            actions, asking questions about past
            events, correcting grammar mistakes,
            and writing a professional project
            update using the Past Simple.
          </p>

          <div className="hw03CompleteGrammar">
            <span>We checked / We updated</span>
            <span>We found / We sent</span>
            <span>Did you check ...?</span>
            <span>We didn't receive ...</span>
          </div>
        </section>

        {/* FINAL MESSAGE */}

        <section className="hw03CompleteFinal">
          <p className="hw03CompleteFinalTitle">
            A message from Natalia
          </p>

          <h2>
            Another mission complete.{" "}
            <span>Keep growing!</span>
          </h2>

          <p>
            Every time you practise English,
            you become more confident communicating
            at work. Keep learning, and I'll see
            you in our next project!
          </p>

          <div className="hw03CompleteSignature">
            With love, Natalia 💜
          </div>

          <div className="hw03CompleteActions">
            <PrimaryButton
              onClick={() => navigate("/")}
            >
              Return to Project English
              <ArrowRight size={19} />
            </PrimaryButton>
          </div>
        </section>

      </div>
    </main>
  );
}
