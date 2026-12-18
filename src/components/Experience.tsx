// Experience.tsx: one row per job.
// Left: dates. Middle: role, company, 1 main point, "+ N more" and case study link.
// Right: the job's 2 metric cards, always visible.
import { useState } from "react";
import { Link } from "react-router-dom";
import { experience, impactStrip, type Job } from "../data/content";
import "./Experience.css";

// true = show the 4-number strip above the rows (it repeats numbers shown in the rows)
const SHOW_IMPACT_STRIP = false;

function JobRow({ job }: { job: Job }) {
  const [open, setOpen] = useState(Boolean(job.openByDefault));
  const [main, ...more] = job.bullets;
  const panelId = `job-${job.company.replace(/\W+/g, "-").toLowerCase()}`;
  const hasMore = more.length > 0;
  const toggle = () => {
    if (hasMore) setOpen((o) => !o);
  };

  return (
    <li className={`xrow ${open ? "xrow--open" : ""}`}>
      {/* Clicking anywhere on the row toggles it; the button is the accessible control */}
      <div className={`xrow__head ${hasMore ? "xrow__head--click" : ""}`} onClick={toggle}>
        <span className="xrow__dates">{job.dates}</span>

        <div className="xrow__main">
          <h3 className="xrow__role">{job.role}</h3>
          <p className="xrow__company">
            {job.company} · {job.location}
          </p>
          {main && <p className="xrow__point">{main}</p>}

          {/* Extra points + tags: always in the page, animated open by CSS */}
          {hasMore && (
            <div id={panelId} className="xrow__panel" onClick={(e) => e.stopPropagation()}>
              <div className="xrow__panel-inner">
                <ul className="xrow__bullets">
                  {more.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="xrow__tags">
                  {job.tags.map((t) => (
                    <span key={t} className="xrow__tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {(hasMore || job.caseStudyId) && (
            <div className="xrow__actions">
              {hasMore && (
                <button
                  type="button"
                  className="xrow__toggle"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle();
                  }}
                >
                  <span className="xrow__plus" aria-hidden="true">+</span>
                  {open ? "Show less" : `${more.length} more`}
                </button>
              )}
              {job.caseStudyId && (
                <Link
                  to={`/work/${job.caseStudyId}`}
                  className="xrow__case"
                  onClick={(e) => e.stopPropagation()}
                >
                  Case study →
                </Link>
              )}
            </div>
          )}
        </div>

        {/* The 2 metric cards, always visible */}
        {job.metrics && job.metrics.length > 0 && (
          <div className="xrow__tiles">
            {job.metrics.map((m, i) => (
              <div key={m.label} className={`tile ${i === 0 ? "tile--blue" : "tile--coral"}`}>
                <span className="tile__value">{m.value}</span>
                <span className="tile__label">{m.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <p className="eyebrow">01 · Experience</p>
        <h2 className="experience__title">Where I've worked</h2>

        {SHOW_IMPACT_STRIP && (
          <div className="impact">
            {impactStrip.map((s) => (
              <div className="impact__cell" key={s.value + s.label}>
                <span className="impact__value">{s.value}</span>
                <span className="impact__label">{s.label}</span>
                <span className="impact__co">{s.company}</span>
              </div>
            ))}
          </div>
        )}

        <ol className="xrows">
          {experience.map((job) => (
            <JobRow key={job.company} job={job} />
          ))}
        </ol>
      </div>
    </section>
  );
}