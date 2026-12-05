// HowIWork.tsx : section 02. The Discover -> Build -> Deploy -> Explain loop.
// It shows the FDE story at a glance, before anyone opens a project.

import { workSteps } from "../data/content";
import "./HowIwork.css";

export default function HowIWork(){
    return (
        <section id="how" className="how container">
            <p className="eyebrow">02 · How I work</p>
            <h2 className="how__title">From the first call to a system people use.</h2> 

            <ol className="how__steps">
                {workSteps.map((item, index) =>(
                    <li key={item.step} className = "how__step">
                        <span className="how__num">{String(index + 1).padStart(2,"0")}</span>
                        <h3 className="how__name">{item.step}</h3>
                        <p className="how__detail">{item.detail}</p>

                    </li>
                ))} 
            </ol>
        </section>
    );
}