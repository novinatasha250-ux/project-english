
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FilePenLine,
  MessageSquareText,
  PartyPopper,
  Sparkles,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import { markProjectPartComplete } from "../utils/projectProgress";

import "../styles/learn/homework-complete03.css";

// ============================================
// PROJECT 08 — HOMEWORK COMPLETE
// WHAT HAVE YOU DONE?
// ============================================

const activities = [
  {
    title: "What's Been Done?",
    description:
      "Checking completed and unfinished tasks using the Present Perfect",
    icon: ClipboardCheck,
  },
  {
    title: "Have You Finished Yet?",
    description:
      "Reviewing project status and answering client questions with just, already, and yet",
    icon: MessageSquareText,
  },
  {
    title: "The Weekly Update",
    description:
      "Writing a progress update for the client using the Present Perfect",
    icon: FilePenLine,
  },
];

export default function HomeworkComplete08() {
  const navigate = useNavigate();

  const studentName =
    sessionStorage
      .getItem("project08StudentName")
      ?.trim() || "";

  const submitted =
    sessionStorage.getItem("project08Submitted") === "true";

  // ============================================
  // SAVE HOMEWORK COMPLETION
  // Only after the final writing is submitted.
  // ============================================

  useEffect(() => {
    if (submitted) {
      markProjectPartComplete(8, "homework");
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
            Complete and send your weekly project
            update to finish Project 08.
          </p>

          <PrimaryButton
            onClick={() =>
              navigate("/project08/homework/update")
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
            PROJECT 08 COMPLETED
          </div>

          <h1>
            Amazing work
            {studentName ? `, ${studentName}` : ""}!
          </h1>

          <p className="hw03CompleteHeroSubtitle">
            You've completed What Have You Done?
            and practised discussing achievements,
            checking project progress, and writing
            updates using the Present Perfect.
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

            <h2>Three activities completed!</h2>

            <p>
              Here's what you've worked on in Project 08.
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
            You can talk about what you've done,
            check what's finished, and explain
            what's still left to do.
          </h2>

          <p>
            You've practised describing completed
            actions, asking questions about progress,
            using just, already, and yet, and writing
            a professional project update using
            the Present Perfect.
          </p>

          <div className="hw03CompleteGrammar">
            <span>We've finished the drawings.</span>
            <span>She's already checked the report.</span>
            <span>Have you sent it yet?</span>
            <span>We haven't finished it yet.</span>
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
