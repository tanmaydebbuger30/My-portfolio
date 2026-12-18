import StreamingHeadline from "./StreamingHeadline";
// Hero.tsx: the first screen. Label, headline, sub-line, stat chips, buttons, "Now" line.
import { profile, heroStats } from "../data/content";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero container">
      <p className="eyebrow">{profile.eyebrow}</p>

      {/* Big serif headline, then a smaller muted line under it */}
      <StreamingHeadline className="hero__headline" text={profile.headline} />
      <p className="hero__sub">{profile.subheadline}</p>

      {/* Stat chips, built from the heroStats array in content.ts */}
      <ul className="hero__stats">
        {heroStats.map((stat) => (
          <li key={stat}>{stat}</li>
        ))}
      </ul>

      <div className="hero__actions">
        <a href="#work" className="btn btn--primary">
          See my work
        </a>
        <a href={profile.resumeUrl} className="btn" download="Tanmay_Pendharkar_Resume.pdf">
          Resume
        </a>
        {/* Opens the chat widget (it listens for the "open-chat" event) */}
        <button type="button" className="btn hero__ask" onClick={() => window.dispatchEvent(new Event("open-chat"))}>
          Ask my AI assistant
        </button>
      </div>

      <a href="#building" className="hero__now">
        <span className="hero__dot" aria-hidden="true" />
        Now: {profile.now} <span className="hero__now-arrow">↓</span>
      </a>
    </section>
  );
}