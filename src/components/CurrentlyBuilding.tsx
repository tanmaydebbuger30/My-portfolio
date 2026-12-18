// CurrentlyBuilding.tsx: homepage section for the project in progress (the Jira Ticket Solver).
// Shows the animated example board; the full design lives on the case study page.
import { Link } from "react-router-dom";
import { projects } from "../data/content";
import JiraBoard from "./JiraBoard";
import "./CurrentlyBuilding.css";

export default function CurrentlyBuilding() {
  const project = projects.find((p) => p.id === "jira-solver");
  if (!project) return null;

  return (
    <section id="building" className="building container" aria-labelledby="building-title">
      <div className="building__head">
        <div>
          <p className="eyebrow">Currently building</p>
          <h2 id="building-title" className="building__title">
            {project.title}
            <span className="building__status">{project.status}</span>
          </h2>
          <p className="building__summary">{project.summary}</p>
        </div>
        <Link to={`/work/${project.id}`} className="building__link">
          See the full design →
        </Link>
      </div>

      <JiraBoard compact />
    </section>
  );
}
