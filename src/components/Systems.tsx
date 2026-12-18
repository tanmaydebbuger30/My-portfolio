// Systems.tsx: section 01, in the harrisonjansma.com layout.
// Top: the LiveDemo showcase card (featured project).
// Below: numbered rows for every OTHER project. Rows with a caseStudy are clickable.
import { Link } from "react-router-dom";
import { projects, type Status } from "../data/content";
import LiveDemo from "./LiveDemo";
import "./Systems.css";

// "Under Maintenance" -> "status--under-maintenance" (colors the status highlight)
function statusClass(status: Status) {
  return "row__status status--" + status.toLowerCase().replaceAll(" ", "-");
}

// Only treat it as a link once the {placeholder} is replaced by a real URL
function isUrl(value?: string) {
  return value !== undefined && value.startsWith("http");
}

export default function Systems() {
  // The featured project lives in the LiveDemo card, so the rows skip it
  const rows = projects.filter((p) => !p.featured && p.kind !== "work")
  return (
    <section id="work" className="systems container">
      <p className="eyebrow">02 · Projects</p>
      <h2 className="systems__title">Things I've built on my own.</h2>

      <LiveDemo />

      <ol className="systems__list">
        {rows.map((project, index) => (
          <li
            key={project.id}
            id={project.id}
            className={project.caseStudy ? "row row--link" : "row"}
          >
            {/* Column 1: number */}
            <span className="row__num">{String(index + 1).padStart(2, "0")}</span>

            {/* Column 2: category, title, tech pills, links */}
            <div className="row__main">
              <p className="row__category">{project.category}</p>
              <h3 className="row__title">
                {/* With a write-up, the title link stretches over the whole row */}
                {project.caseStudy ? (
                  <Link to={`/work/${project.id}`} className="row__stretch">
                    {project.title}
                  </Link>
                ) : (
                  project.title
                )}
              </h3>

              <ul className="row__tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <div className="row__actions">
                {isUrl(project.liveUrl) && (
                  <a href={project.liveUrl} className="btn btn--primary" target="_blank" rel="noreferrer">
                    Open the live demo
                  </a>
                )}
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} className="row__link" target="_blank" rel="noreferrer">
                    {link.label} →
                  </a>
                ))}
                {project.caseStudy && (
                  <span className="row__more">Read the full case study →</span>
                )}
              </div>
            </div>

            {/* Column 3: description */}
            <p className="row__summary">{project.summary}</p>

            {/* Column 4: metric cards (if the project has numbers), else highlights; status last */}
            {project.metrics && project.metrics.length > 0 ? (
              <div className="row__right">
                <div className="row__tiles">
                  {project.metrics.map((m, i) => (
                    <div key={m.label} className={`tile ${i === 0 ? "tile--blue" : "tile--coral"}`}>
                      <span className="tile__value">{m.value}</span>
                      <span className="tile__label">{m.label}</span>
                    </div>
                  ))}
                </div>
                <div className="row__statusline">
                  <span className={statusClass(project.status)}>{project.status}</span>
                  <span>{project.statusNote}</span>
                </div>
              </div>
            ) : (
              <dl className="row__highlights">
                {project.highlights.map((h) => (
                  <div key={h.label}>
                    <dt>{h.label}</dt>
                    <dd>{h.sub}</dd>
                  </div>
                ))}
                <div>
                  <dt className={statusClass(project.status)}>{project.status}</dt>
                  <dd>{project.statusNote}</dd>
                </div>
              </dl>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}