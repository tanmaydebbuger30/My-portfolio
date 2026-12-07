import {
    Sparkles,
    FileSearch,
    CircleCheck,
    Layers,
    Handshake,
    Users,
    type LucideIcon,
} from "lucide-react";
import { focusAreas, type FocusArea } from "../data/content";
import "./WhatIWorkOn.css";

// Maps each icon key in contentt.ts to an actual icon component.

const icons: Record<FocusArea["icon"], LucideIcon> ={
    agents : Sparkles,
    retrieval : FileSearch,
    evals : CircleCheck,
    data : Layers,
    clients : Handshake,
    team : Users,
};

export default function WhatIWorkOn(){
    return (
        <section id = "focus" className="focus container">
            <p className = "focus__eyebrow">02 - Whhat I work On</p>
            <h2 className="focus__title">From a client's problem to production</h2>
            <p className="focus__sub">the problem I like solving.</p>

            <ul className="focus__grid">
                {focusAreas.map((area) => {
                    const Icon = icons[area.icon];
                    return(
                        <li key={area.title} className = "focus__card">
                            <span className  = "focus__icon" aria-hidden = "true">
                                <Icon size = {22} strokeWidth = {1.6} />
                            </span>
                            <h3 className = "focus__name">{area.title}</h3>
                            <p className = "focus__detail">{area.detail}</p>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
