// SelectedWork.tsx: section 01. Numbered project list with status badges.
// All data comes from content.ts.
import { projects, type Status } from "../data/content";
import "./SelectedWork.css";

// Turns "Client engagement" into a CSS-safe class: "badge badge--client-engagement"
function statusClass(status: Status) {
  return "badge badge--" + status.toLowerCase().replace(" ", "-");
}

export default function SelectedWork() {
  return (
    <section id="work" className="work container">
      <p className="eyebrow">01 · Selected work</p>
      <h2 className="work__title">Systems I've built and shipped.</h2>

      <ol className="work__list">
        {/* map gives each project AND its position (index), starting at 0 */}
        {projects.map((project, index) => (
          <li key={project.id} className="work__item">
            {/* padStart turns 1 into "01" */}
            <span className="work__num">{String(index + 1).padStart(2, "0")}</span>

            <div className="work__body">
              <div className="work__head">
                <h3 className="work__name">{project.title}</h3>
                <span className="work__type">{project.typeLabel}</span>
              </div>
              <p className="work__summary">{project.summary}</p>
              <p className="work__metric">{project.metric}</p>

              {/* Only show the links row if the project has links */}
              {project.links.length > 0 && (
                <div className="work__links">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {link.label} →
                    </a>
                  ))}
                </div>
              )}
            </div>

            <span className={statusClass(project.status)}>{project.status}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}