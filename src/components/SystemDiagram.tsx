import { useState } from "react";
import { lexitalkPipeline } from "../data/content";
import "./SystemDiagram.css";


export default function SystemDiagram(){
    //Remember which step is selected. Start with the first one.
    const [activeID, setActiveId] = useState(lexitalkPipeline[0].id);

    // Find the full data for the selected step.
    // "?? lexiTalkPipline[0]" is a fallback in case nothing matches.
    
    const active = 
    lexitalkPipeline.find((node) => node.id === activeID) ?? lexitalkPipeline[0];

    return(
        <section className = "diagram container" aria-label = "LexiTalk System Design">
            <div className = "diagram_card">
                <div className="diagram_header">
                    <p className="eyebrow"> System design · LexiTalk </p>
                    <a href = "#work" className="diagram_link"> See the project →</a>
                </div>

                <ol className="diagram__flow">
                    {lexitalkPipeline.map((node, index) => {
                        const isActive = node.id === activeID;
                        const isLast = index === lexitalkPipeline.length - 1;

                        return (
                        <li key={node.id} className="diagram__step">
                            {/* A real <button> makes it work with keyboard and screen readers.
                                onMouseEnter = hover (desktop), onFocus = Tab key, onClick = tap (mobile). */}
                            <button
                            type="button"
                            className={isActive ? "diagram__node is-active" : "diagram__node"}
                            aria-pressed={isActive}
                            onMouseEnter={() => setActiveId(node.id)}
                            onFocus={() => setActiveId(node.id)}
                            onClick={() => setActiveId(node.id)}
                            >
                            <span className="diagram__num">{String(index + 1).padStart(2, "0")}</span>
                            <span className="diagram__label">{node.label}</span>
                            {node.planned && <span className="diagram__tag">planned</span>}
                            </button>

                            {/* Arrow between steps, but not after the last one */}
                            {!isLast && <span className="diagram__arrow" aria-hidden="true" />}
                        </li>
                        );
                    })}
                </ol>
                {/* aria-live tells screen readers to announce the text when it changes */}
                <div className="diagram__detail" aria-live="polite">
                <p className="diagram__detail-title">
                    {active.title}
                    {active.planned && <span className="diagram__tag">planned</span>}
                </p>
                <p className="diagram__detail-text">{active.detail}</p>
                </div>
            </div>
        </section>
    );
}