import { useState } from "react";
import {profile} from "../data/content";

import "./Contact.css";


export default function Contact(){

    const [copied, setCopied] = useState(false);

    function copyEmail(){
        navigator.clipboard.writeText(profile.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);

    }

    return(
        <>
            <section id = "contact" className="contact container">
                <p className="eyebrow">05 · Contact</p>
                <h2 className="contact_title"> Let's build something real.</h2>
                <p className="contact__lead">
                    Open to Forward Deployed, Applied AI and AI Engineer roles. Based in {profile.location}.
                </p>

                <div className="contact__email">
                    <a href ={`mailto:${profile.email}` }>{profile.email}</a>
                    <button type = "button" onClick={copyEmail} className ="contact__copy">
                        {/* ternary: condition ? if-true : if-false */}
                        {copied ? "Copied ✓" : "Copy"}
                    </button>

                </div>

                <div className="contact__links">
                    <a href={profile.resumeUrl} download="Tanmay_Pendharkar_Resume.pdf">Resume →</a>        
                    <a href={profile.github} target="_blank" rel="noreferrer">GitHub →</a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn →</a>
                </div>
            </section>
            <footer className="footer container">
                {/* getFullYear() keeps the year current automatically */}
                <span>© {new Date().getFullYear()} {profile.name}</span>
                <span>Built with React, TypeScript and Vercel</span>
            </footer>
        </>
    );
}
