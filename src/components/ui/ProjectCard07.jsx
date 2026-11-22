
import { useNavigate } from "react-router-dom";
import { SearchCheck } from "lucide-react";

import "../../styles/project-card.css";
import PrimaryButton from "./PrimaryButton";

export default function ProjectCard07() {
  const navigate = useNavigate();

  return (
    <div className="projectCard">
      <div className="projectNumber">
        Project 07
      </div>

      <div className="homeProjectIcon">
        <SearchCheck size={32} strokeWidth={1.8} />
      </div>

      <h3>Past Simple</h3>

      <p className="projectInfo">
        What Went Wrong? • A2 • 15 min
      </p>

      <PrimaryButton
        onClick={() => navigate("/project07")}
      >
        Start Project
      </PrimaryButton>
    </div>
  );
}
