// Experience.tsx: section 01. A timeline of every role, newest first.
// Left: dates + location. Right: role, company, what you did, tools, case study link.
import { Link } from "react-router-dom";
import { experience } from "../data/content";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="exp container">
      <p className="eyebrow">01 · Experience</p>
      <h2 className="exp__title">Where I've done the work.</h2>

      <ol className="exp__list">
        {experience.map((job) => (
          <li key={job.company + job.role} className="exp__item">
            {/* Left column: when and where */}
            <div className="exp__when">
              <span className="exp__dates">{job.dates}</span>
              <span className="exp__location">{job.location}</span>
            </div>

            {/* Right column: what */}
            <div className="exp__body">
              <h3 className="exp__role">{job.role}</h3>
              <p className="exp__company">{job.company}</p>

              <ul className="exp__bullets">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              {job.tags.length > 0 && (
                <ul className="exp__tags">
                  {job.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}

              {job.caseStudyId && (
                <Link to={`/work/${job.caseStudyId}`} className="exp__more">
                  Read the case study →
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}