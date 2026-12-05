import {profile, keyFacts, experience} from "../data/content";

import "./About.css";

export default function About(){
    return (
        <section id="about" className="about container">
            <p className="eyebrow">04 · About</p>
            <h2 className="about__title">The short version.</h2>

            <div className="about_grid">
                {/* Left column: bio paragraphs */}
                <div className = "about__bio">
                    {profile.bio.map((paragraph)=>(
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
                {/* Right column: key facts, then experience */}
                <aside>
                    {/* <dl> = description list: label (dt) + value (dd) pairs */}
                    <dl className="about__facts">
                        {keyFacts.map((fact)=>(
                            <div key={fact.label} className="about__fact">
                                <dt>{fact.label}</dt>
                                <dd>{fact.value}</dd>
                            </div>
                        ))}
                    </dl>

                    <h3 className="about__subhead">Experience</h3>
                    <ul className="about_jobs">
                        {experience.map((job)=>(
                            <li key={job.company} className="about__job">
                                <div>
                                    <p className="about_company">{job.company}</p>
                                    <p className="about_role">{job.role}</p>
                                </div>
                                <span className="about__dates">{job.dates}</span>
                            </li>
                        ))}
                    </ul>
                </aside>
            </div>
        </section>
    );
}