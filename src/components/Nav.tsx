// Nav.tsx: the top bar. Your name on the left, section links, social icons and resume on the right.
import { Link } from "react-router-dom";
import { profile } from "../data/content";
import SocialLinks from "./SocialLinks";
import "./Nav.css";

// The section links. "/#work" goes to the homepage, then jumps to id="work".
const links = [
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        {/* Goes to the homepage from any page, and scrolls to the top */}
        <Link
          to="/"
          className="nav__name"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          {profile.name}
        </Link>

        <nav className="nav__links" aria-label="Main">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}

          {/* GitHub + LinkedIn icon buttons */}
          <SocialLinks />

          <a href={profile.resumeUrl} className="nav__resume" download="Tanmay_Pendharkar_Resume.pdf">
            Resume ↓
          </a>
        </nav>
      </div>
    </header>
  );
}
