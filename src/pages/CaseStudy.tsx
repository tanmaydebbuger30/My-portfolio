// CaseStudy.tsx: a full project write-up in the harrisonjansma.com layout.
// The URL decides which project: /work/<id>
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/content";
import JiraBoard from "../components/JiraBoard";
import "./CaseStudy.css";

export default function CaseStudy() {
  const { id } = useParams();                        // reads <id> from the URL
  const project = projects.find((p) => p.id === id);

  // Start at the top whenever a case study opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project || !project.caseStudy) {
    return (
      <main className="container cs-missing">
        <h1>Case study not found</h1>
        <Link to="/#work">← Back to projects</Link>
      </main>
    );
  }

  const study = project.caseStudy;

  return (
    <main>
      {/* ---------- Banner ---------- */}
      <header className="cs-banner">
        <div className="container">
          <h1 className="cs-banner__title">{project.title}</h1>
          <nav className="cs-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">→</span>
            <Link to="/#work">Projects</Link>
            <span aria-hidden="true">→</span>
            <span>{project.title}</span>
          </nav>
        </div>
      </header>

      {/* ---------- Body ---------- */}
      <article className="cs container">
        <p className="cs__category">{project.category}</p>
        <p className="cs__lead">{study.lead}</p>

        {study.note && <aside className="cs__note">{study.note}</aside>}

        <dl className="cs__highlights">
          {project.highlights.map((h) => (
            <div key={h.label}>
              <dt>{h.label}</dt>
              <dd>{h.sub}</dd>
            </div>
          ))}
          <div>
            <dt>{project.status}</dt>
            <dd>{project.statusNote}</dd>
          </div>
        </dl>

        {/* Extra animated visual for projects that have one */}
        {project.visual === "jira-board" && <JiraBoard />}

        {study.sections.map((section) => (
          <section key={section.heading} className="cs__section">
            <h2>{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}

        <div className="cs__footer">
          {project.liveUrl?.startsWith("http") && (
            <a href={project.liveUrl} className="btn btn--primary" target="_blank" rel="noreferrer">
              Open the live demo
            </a>
          )}
          {project.links.map((link) => (
            <a key={link.href} href={link.href} className="btn" target="_blank" rel="noreferrer">
              {link.label} →
            </a>
          ))}
          <Link to="/#work" className="cs__back">← All projects</Link>
        </div>
      </article>
    </main>
  );
}