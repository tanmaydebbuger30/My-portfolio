// Skills.tsx: skills grouped by area.
// A chip opens the case study (proofId) or the GitHub repo (href) that proves it.
import { Link } from "react-router-dom";
import { skillGroups, projects, type Skill } from "../data/content";
import "./Skills.css";

// Look up a project's title from its id, for the hover hint
function projectTitle(id: string) {
  return projects.find((p) => p.id === id)?.title ?? "";
}

// One chip: an internal Link for case studies, a normal <a> for GitHub
function SkillChip({ skill }: { skill: Skill }) {
  // Inside this "if", TypeScript knows proofId is a string, not undefined
  if (skill.proofId) {
    return (
      <Link
        to={`/work/${skill.proofId}`}
        className="skills__chip"
        title={`See it in ${projectTitle(skill.proofId)}`}
      >
        {skill.name}
        <span aria-hidden="true">↗</span>
      </Link>
    );
  }

  return (
    <a
      href={skill.href}
      className="skills__chip"
      target="_blank"
      rel="noreferrer"
      title="See the code on GitHub"
    >
      {skill.name}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills container">
      <p className="eyebrow">05 · Skills &amp; tooling</p>
      <h2 className="skills__title">Every skill links to the work that proves it.</h2>

      <div className="skills__grid">
        {skillGroups.map((group) => (
          <div key={group.group} className="skills__group">
            <h3 className="skills__group-name">{group.group}</h3>
            <ul className="skills__list">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <SkillChip skill={skill} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}