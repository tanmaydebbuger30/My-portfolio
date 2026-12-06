// Systems.tsx: section01. One big flagship card, then smaller cards.

import{projects, type Status} from "../data/content";
import "./Systems.css";

function statusClass(status : Status) {
    return "badge badge--" + status.toLowerCase().replaceAll(" ", "-");
}

function isURL(value?: string){
    return value!== undefined && value.startsWith("http");
}

export default function Systems() {
    const flagship = projects.find((p) => p.featured);
    const others = projects.filter((p) => !p.featured);

    return(
        <section id="work" className=" sytems container">
            <p className = "eyebrow"> 01· Systems</p> 
            <h2 className="systems__title">Systems I've built and shipped.</h2>

            {/* -------------Flagship card ------------ */}
            {flagship && (
                <article className="flagship">
                    <div className = "flag__top">
                        <p className="eyebrow"> Flagship · {flagship.typeLabel} </p>
                        <span className={statusClass(flagship.status)} >{flagship.status}</span>
                    </div>

                    <h3 className="flagship__name">{flagship.title}</h3>
                    <p className="flagship__summary">{flagship.summary}</p>
                    <p className="flagship__metric">{flagship.metric}</p>

                    <div className="flagship__actions">
                        {isURL(flagship.liveUrl) && (
                            <a href={flagship.liveUrl} className = "btn btn--primary" target = "_blank"  rel="noreferrer">
                                Open the Live Demo
                            </a>

                        )}
                        {flagship.writeupUrl && (
                            <a href = {flagship.writeupUrl} className="btn">
                                read the write-up
                            </a>
                        )}

                        {flagship.links.map((link) => (
                            <a key={link.href} href={link.href} className="btn" target="_blank" rel="noreferrer">
                                {link.label} →
                            </a>
                        ))}
                    </div>
                </article>
            )}

                    {/* ---------- Smaller cards ---------- */}
            <ol className="systems__grid">
                {others.map((project, index) => (
                <li key={project.id} className="card">
                    <div className="card__top">
                    {/* +2 because the flagship counts as 01 */}
                    <span className="card__num">{String(index + 2).padStart(2, "0")}</span>
                    <span className={statusClass(project.status)}>{project.status}</span>
                    </div>

                    <h3 className="card__name">{project.title}</h3>
                    <p className="card__type">{project.typeLabel}</p>
                    <p className="card__summary">{project.summary}</p>
                    <p className="card__metric">{project.metric}</p>

                    {project.links.length > 0 && (
                    <div className="card__links">
                        {project.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                            {link.label} →
                        </a>
                        ))}
                    </div>
                    )}
                </li>
                ))}
            </ol>
        </section>
    );
}