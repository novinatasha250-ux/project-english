
import { useNavigate } from "react-router-dom";
import { CheckCheck } from "lucide-react";

import "../../styles/project-card.css";
import PrimaryButton from "./PrimaryButton";

export default function ProjectCard08() {
  const navigate = useNavigate();

  return (
    <div className="projectCard">
      <div className="projectNumber">
        Project 08
      </div>

      <div className="homeProjectIcon">
        <CheckCheck size={32} strokeWidth={1.8} />
      </div>

      <h3>Present Perfect</h3>

      <p className="projectInfo">
        What Have You Done? • A2 • 20 min
      </p>

      <PrimaryButton
        onClick={() => navigate("/project08")}
      >
        Start Project
      </PrimaryButton>
    </div>
  );
}
