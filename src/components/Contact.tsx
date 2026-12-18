// Contact.tsx: closing call to action. Text on the left, photo on the right, footer below.
import { useState } from "react";
import { profile } from "../data/content";
import SocialLinks from "./SocialLinks";
import "./Contact.css";

export default function Contact() {
  // "copied" flips to true for 2 seconds after the Copy button is clicked
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="contact">
      <div className="container contact__grid">
        {/* Left: the text */}
        <div>
          <p className="eyebrow">05 · Contact</p>
          <h2 className="contact__title">Let's build something real.</h2>
          <p className="contact__lead">
            Open to Forward Deployed, Applied AI and AI Engineer roles. Based in {profile.location}.
         </p>

          <div className="contact__email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="contact__copy" onClick={copyEmail}>
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>

          <div className="contact__links">
            <SocialLinks variant="labelled" />
            <a
              href={profile.resumeUrl}
              download="Tanmay_Pendharkar_Resume.pdf"
              className="social social--labelled"
            >
              Resume ↓
            </a>
          </div>
        </div>

        {/* Right: the photo (onlows if profile.photo is set) */}
        {profile.photo && (
          <img
            src={profile.photo}
            alt="Tanmay Pendharkar"
            className="contact__photo"
            width={220}
            height={220}
          />
        )}
      </div>

      <footer className="container footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, TypeScript and Vercel</span>
      </footer>
    </section>
  );
}
