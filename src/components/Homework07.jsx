
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Clock3,
  FilePenLine,
  FileSearch,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import PrimaryButton from "./ui/PrimaryButton";
import "../styles/learn/homework05.css";

// ============================================
// PROJECT 07 — PAST SIMPLE HOMEWORK
// MISSION 03: THE DESIGN PROJECT INVESTIGATION
// ============================================

const activities = [
  {
    number: "01",
    icon: FileSearch,
    title: "The Missing Drawing",
    description:
      "Investigate why a technical drawing was missing from the latest project folder. Find out what the team checked, updated, and sent.",
    detail: "Project documents",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "The Client's Comments",
    description:
      "Reconstruct a conversation about the client's requested changes and the team's response.",
    detail: "Workplace conversations",
  },
  {
    number: "03",
    icon: FilePenLine,
    title: "The Project Update",
    description:
      "Write a short project update explaining what the engineers completed, what went wrong, and how they responded.",
    detail: "Writing task",
  },
];

export default function Homework07() {
  const navigate = useNavigate();

  const [studentName, setStudentName] = useState(
    () =>
      sessionStorage.getItem("project07StudentName") || ""
  );

  const [showNameError, setShowNameError] = useState(false);

  function startHomework() {
    const name = studentName.trim();

    if (!name) {
      setShowNameError(true);
      return;
    }

    sessionStorage.setItem("project07StudentName", name);

    navigate("/project07/homework/drawings");
  }

  return (
    <div className="app">
      <div className="card p03h-page">

        {/* BACK BUTTON */}

        <button
          type="button"
          className="backButton"
          onClick={() => navigate("/project07")}
        >
          ← Back
        </button>

        <p className="p03h-projectLabel">
          PROJECT 07 / HOMEWORK
        </p>

        {/* HERO */}

        <header className="p03h-hero">
          <div className="p03h-heroText">

            <span className="p03h-pill">
              <Sparkles size={16} />
              YOUR ENGINEERING MISSION
            </span>

            <h1>
              The Design Project
              <span> Investigation!</span>
            </h1>

            <p>
              Practise <strong>Past Simple</strong>{" "}
              while investigating a problem with
              project documentation at an
              engineering design institute.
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

        <section className="p03h-intro p05h-mission">

          <span className="p03h-eyebrow">
            YOUR MISSION
          </span>

          <h2>
            Something went wrong with the
            project documents!
          </h2>

          <p>
            Oksana, Alexander, and Nikita work
            together on an engineering design
            project at CXPP in Kazan.
          </p>

          <p>
            Yesterday, the team prepared
            an updated set of technical drawings
            for a client.
          </p>

          <p>
            But this morning, the client
            reported a problem:{" "}
            <strong>
              one important drawing was missing
              from the project folder.
            </strong>
          </p>

          <p>
            The client also sent comments
            about several design details.
            The engineers need to check
            what happened and prepare
            an updated project report.
          </p>

          <p>
            Your job is to investigate
            the missing drawing, reconstruct
            the team's conversation, and
            write a short project update
            using the Past Simple.
          </p>

        </section>

        {/* HOMEWORK ACTIVITIES */}

        <section className="p03h-activities">

          <div className="p03h-sectionHeading">

            <span className="p03h-eyebrow">
              YOUR HOMEWORK PLAN
            </span>

            <h2>
              Three tasks. One project investigation.
            </h2>

            <p>
              Complete the activities in order
              to find out what happened
              and report the results.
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
                Regular verbs: -ed
              </strong>

              <span>
                Review → reviewed,
                check → checked,
                update → updated
              </span>
            </div>

            <div>
              <strong>
                Irregular verbs
              </strong>

              <span>
                Send → sent,
                find → found,
                make → made,
                write → wrote
              </span>
            </div>

            <div>
              <strong>
                Negative sentences
              </strong>

              <span>
                We didn't receive the file.
                The team didn't check
                the final version.
              </span>
            </div>

            <div>
              <strong>
                Past Simple questions
              </strong>

              <span>
                Did you send the drawing?
                What did the client request?
                When did you update the design?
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
            Ready to investigate the project?
          </h2>

          <p>
            Enter your name so Natalia can
            identify your completed work.
          </p>

          <div className="p03h-nameField">

            <label htmlFor="p07h-studentName">
              Your name
            </label>

            <input
              id="p07h-studentName"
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
                Please enter your name
                before continuing.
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
