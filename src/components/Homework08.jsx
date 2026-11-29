
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Clock3,
  FileCheck2,
  MessageCircle,
  ClipboardList,
  Sparkles,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import "../styles/learn/homework05.css";

// ============================================
// PROJECT 08 — PRESENT PERFECT HOMEWORK
// A WEEK OF PROGRESS
// ============================================

const activities = [
  {
    number: "01",
    icon: FileCheck2,
    title: "What's Been Done?",
    description:
      "Check which drawings, calculations, and documents the team has completed.",
    detail: "Project progress",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "Have You Finished Yet?",
    description:
      "Follow the engineers' conversation and practise questions, short answers, just, already, and yet.",
    detail: "Workplace conversations",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "The Weekly Update",
    description:
      "Prepare a short update about completed and unfinished project tasks.",
    detail: "Writing practice",
  },
];

export default function Homework08() {
  const navigate = useNavigate();

  const [studentName, setStudentName] = useState(
    () => sessionStorage.getItem("project08StudentName") || ""
  );

  const [showNameError, setShowNameError] = useState(false);

  function startHomework() {
    const name = studentName.trim();

    if (!name) {
      setShowNameError(true);
      return;
    }

    sessionStorage.setItem("project08StudentName", name);
    navigate("/project08/homework/progress");
  }

  return (
    <div className="app">
      <div className="card p03h-page">

        {/* BACK BUTTON */}

        <button
          type="button"
          className="backButton"
          onClick={() => navigate("/project08")}
        >
          ← Back
        </button>

        <p className="p03h-projectLabel">
          PROJECT 08 / HOMEWORK
        </p>

        {/* HERO */}

        <header className="p03h-hero">
          <div className="p03h-heroText">
            <span className="p03h-pill">
              <Sparkles size={16} />
              YOUR ENGINEERING MISSION
            </span>

            <h1>
              A Week of
              <span> Progress!</span>
            </h1>

            <p>
              Practise <strong>Present Perfect</strong>{" "}
              while checking what an engineering
              design team has completed and what
              still needs to be done.
            </p>

            <div className="p03h-heroTags">
              <span>A2 Grammar</span>

              <span>
                <Clock3 size={15} />
                20–25 minutes
              </span>

              <span>3 activities</span>
            </div>
          </div>

          <img
            src="/natalia-engineer.png"
            alt="Natalia dressed as an engineer"
            className="p03h-heroNatalia"
          />
        </header>

        {/* MISSION INTRODUCTION */}

        <section className="p03h-intro p08h-mission">
          <span className="p03h-eyebrow">
            YOUR MISSION
          </span>

          <h2>A Week of Progress</h2>

          <p>
            It's Friday at CXPP in Kazan.
            Oksana, Alexander, and Nikita are
            preparing a project update for their client.
          </p>

          <p>
            They've completed several tasks,
            but some documents aren't ready yet.
          </p>

          <p>
            <strong>Your mission:</strong>{" "}
            Find out what's been done,
            what's still unfinished, and
            prepare a short update using
            the Present Perfect.
          </p>
        </section>

        {/* HOMEWORK ACTIVITIES */}

        <section className="p03h-activities">
          <div className="p03h-sectionHeading">
            <span className="p03h-eyebrow">
              YOUR HOMEWORK PLAN
            </span>

            <h2>
              Three tasks. One weekly update.
            </h2>

            <p>
              Complete the activities in order
              to check the team's progress
              and prepare your update.
            </p>
          </div>

          <div className="p03h-activityGrid">
            {activities.map((activity) => {
              const ActivityIcon = activity.icon;

              return (
                <div
                  className="p03h-activityCard"
                  key={activity.number}
                >
                  <div className="p03h-activityTop">
                    <span className="p03h-activityNumber">
                      {activity.number}
                    </span>

                    <div className="p03h-activityIcon">
                      <ActivityIcon size={25} />
                    </div>
                  </div>

                  <h3>{activity.title}</h3>

                  <p>{activity.description}</p>

                  <span className="p03h-activityDetail">
                    {activity.detail}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* GRAMMAR REMINDER */}

        <section className="p03h-reminder">
          <div className="p03h-reminderHeading">
            <Sparkles size={21} />
            <h3>Grammar you'll practise</h3>
          </div>

          <div className="p03h-reminderGrid">
            <div>
              <strong>
                Have / Has + past participle
              </strong>

              <span>
                I've finished the report.
                She has checked the drawing.
              </span>
            </div>

            <div>
              <strong>
                Negative sentences
              </strong>

              <span>
                We haven't sent the documents.
                He hasn't completed the task.
              </span>
            </div>

            <div>
              <strong>
                Present Perfect questions
              </strong>

              <span>
                Have you finished the drawing?
                Has the client replied?
              </span>
            </div>

            <div>
              <strong>
                Just / Already / Yet
              </strong>

              <span>
                I've just finished.
                She's already checked it.
                We haven't sent it yet.
              </span>
            </div>
          </div>
        </section>

        {/* START HOMEWORK */}

        <section className="p03h-start">
          <span className="p03h-eyebrow">
            BEFORE YOU START
          </span>

          <h2>
            Ready to check the team's progress?
          </h2>

          <p>
            Enter your name so Natalia can
            identify your completed work.
          </p>

          <div className="p03h-nameField">
            <label htmlFor="p08h-studentName">
              Your name
            </label>

            <input
              id="p08h-studentName"
              type="text"
              value={studentName}
              placeholder="Enter your name"
              autoComplete="name"
              onChange={(event) => {
                setStudentName(event.target.value);
                setShowNameError(false);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  startHomework();
                }
              }}
            />

            {showNameError && (
              <span className="p03h-error">
                Please enter your name before continuing.
              </span>
            )}
          </div>

          <PrimaryButton onClick={startHomework}>
            Start Homework
            <ArrowRight size={18} />
          </PrimaryButton>
        </section>

      </div>
    </div>
  );
}
